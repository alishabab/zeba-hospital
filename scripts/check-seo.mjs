import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const data = JSON.parse(readFileSync("src/data/hospital.json", "utf8"));
const base = new URL(process.env.NEXT_PUBLIC_SITE_URL || data.seo.siteUrl);
base.search = "";
base.hash = "";
base.pathname = `${base.pathname.replace(/\/+$/, "")}/`;
const absolute = (path) => new URL(path.replace(/^\/+/, ""), base).href;
const image = /^https?:\/\//i.test(data.media.image)
  ? data.media.image
  : absolute(data.media.image);

function decode(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function tags(html, tag) {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "g"))].map(([markup]) =>
    Object.fromEntries(
      [...markup.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)]),
    ),
  );
}

function publicPages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (["_next", "_not-found", "404"].includes(entry.name)) return [];
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return publicPages(path);
    return entry.name === "index.html" ? [path] : [];
  });
}

const titles = new Set();
const descriptions = new Set();
const canonicalUrls = new Set();
const pages = publicPages("out");
assert(pages.length > 0, "Build the static site before checking SEO.");

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert(head, `${file}: metadata must be present in static HTML`);
  const meta = tags(head, "meta");
  const field = (key) => meta.find((tag) => tag.property === key || tag.name === key)?.content;
  const title = decode(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const description = field("description");
  const path = relative("out", file)
    .split(sep)
    .join("/")
    .replace(/index\.html$/, "");
  const canonical = tags(head, "link").find((tag) => tag.rel === "canonical")?.href;

  assert(title.includes(data.hospital.name), `${file}: title must identify the hospital`);
  assert(!titles.has(title), `${file}: duplicate page title`);
  assert(description?.trim(), `${file}: missing description`);
  assert(!descriptions.has(description), `${file}: duplicate description`);
  assert.equal(canonical, absolute(path), `${file}: incorrect canonical URL`);
  assert.equal(field("og:url"), canonical, `${file}: incorrect Open Graph URL`);
  assert.equal(field("og:title"), title, `${file}: incorrect Open Graph title`);
  assert.equal(field("og:description"), description, `${file}: incorrect Open Graph description`);
  assert.equal(field("og:image"), image, `${file}: hospital photo missing from Open Graph`);
  assert.equal(field("og:image:alt"), data.hospital.name, `${file}: missing image alt text`);
  assert.equal(field("og:type"), "website", `${file}: incorrect Open Graph type`);
  assert.equal(field("twitter:card"), "summary_large_image", `${file}: missing Twitter card`);
  assert.equal(field("twitter:image"), image, `${file}: hospital photo missing from Twitter`);
  assert.equal(field("twitter:title"), title, `${file}: incorrect Twitter title`);
  assert.equal(field("twitter:description"), description, `${file}: incorrect Twitter description`);
  assert(
    !meta.some((tag) => tag.name === "robots" && tag.content?.includes("noindex")),
    `${file}: public page blocks indexing`,
  );
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${file}: expected one main heading`);

  const structured = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert(structured, `${file}: missing structured data`);
  const graph = JSON.parse(structured)["@graph"];
  const hospital = graph.find((node) => node["@type"] === "Hospital");
  assert.equal(hospital?.name, data.hospital.name, `${file}: incorrect structured hospital name`);
  assert.equal(hospital?.url, base.href, `${file}: incorrect structured site URL`);
  assert.equal(hospital?.image, image, `${file}: incorrect structured image`);
  assert.deepEqual(
    hospital?.address,
    { "@type": "PostalAddress", ...data.hospital.postalAddress },
    `${file}: incorrect structured address`,
  );
  titles.add(title);
  descriptions.add(description);
  canonicalUrls.add(canonical);
}

const sitemap = readFileSync("out/sitemap.xml", "utf8");
const listedUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => decode(url));
assert.equal(listedUrls.length, canonicalUrls.size, "Sitemap must list each public route once.");
assert.deepEqual(new Set(listedUrls), canonicalUrls, "Sitemap and canonical URLs must match.");
assert(
  readFileSync("out/robots.txt", "utf8").includes(`Sitemap: ${absolute("sitemap.xml")}`),
  "Incorrect sitemap location in robots.txt.",
);
assert(
  tags(readFileSync("out/404.html", "utf8"), "meta").some(
    (tag) => tag.name === "robots" && tag.content?.includes("noindex"),
  ),
  "The 404 page must not be indexed.",
);

console.log(
  `SEO checks passed for ${pages.length} static pages, social previews, structured data, sitemap, robots.txt and 404 indexing.`,
);
