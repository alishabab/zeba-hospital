# Zeba Saifi Hospital

A responsive, mobile-first hospital website built with **Next.js 16.5.0, TypeScript, React 19 and Tailwind CSS 4**. All hospital content comes from `src/data/hospital.json`. Every route is generated as static HTML; no server, database or API is needed.

## Development

Requires Node.js 20.9+ (Node 22 recommended).

```sh
npm install
npm run dev
```

## Verify and build

```sh
npm run lint
npm run typecheck
npm run build
npm run check:seo
npm run preview
```

The production build is exported to `out/`. The preview command serves that directory locally.

## Routes

| Page                     | Route                    |
| ------------------------ | ------------------------ |
| Home                     | `/`                      |
| Gallery                  | `/gallery/`              |
| Departments              | `/departments/`          |
| Imaging                  | `/departments/imaging/`  |
| Pharmacy                 | `/departments/pharmacy/` |
| Find a doctor            | `/doctors/`              |
| About, NOCs and licences | `/about/`                |
| Appointment request      | `/appointment/`          |

Department routes are generated from the JSON using `generateStaticParams`. Add another department to the JSON and rebuild to create its route. Doctor search and specialty/language filters run in the browser. The gallery supports category and media filters, keyboard-accessible image dialogs and video playback.

## Editing content

Edit `src/data/hospital.json` and rebuild:

- `hospital`: name, description, contact details, address, hours and optional external `bookingUrl`. `hospital.name` is the single source for the full one-line name in the header and footer.
- `hospital.logo`: logo image path (currently `/logo.png`, copied from the supplied logo). The header, footer and browser icon use it, including on GitHub Pages subpaths.
- `navigation`: menu labels and routes.
- `departments`: descriptions, services, visit notes, cover image, `sample` image label, document-section text and department-specific documents.
- `doctors`: doctor details, individual image URLs, languages, specialty, consultation days and times. `featured` chooses home-page profiles, and `sample` controls the sample label.
- `gallery`: individual media URLs, thumbnails, captions, categories and media types. `featured` chooses home-page images. Set `department` to a department slug (for example, `"pharmacy"`) to also show an item in that department's photo/video gallery; use `null` for general hospital media.
- `media`: the sample image and video URLs supplied for this project.
- `documents`: hospital registration, NOCs and licences.
- `values` and `faqs`: informational content.
- `content`: page headings, descriptions and section copy.
- `seo`: canonical site URL, locale and each page's search/social title and description. Each department has its own `seo` title and description.

Set `sample: true` for preview-only doctor or gallery entries and `sample: false` for supplied hospital content. `media.sample` controls shared image labels. An empty `hospital.sampleNotice` hides the footer notice. No fabricated contact details or certifications are displayed.

The current JSON contains Dr Shadab Ali and Dr Firdaus Parveen, their supplied MBBS/MD qualifications and profile pictures, the hospital photograph, four pharmacy photographs and the pharmacy licence URL. Unprovided doctor specialties, experience and consultation times are `null`; languages are an empty array. These fields are hidden until supplied. Specialty and language filters appear automatically when the corresponding doctor data is added. Add more doctors to `doctors`, images to `gallery` and documents to a department's `documents` array, then rebuild; no component changes are needed.

### Adding documents

Place approved PDFs in `public/documents/`, then set the corresponding document's `url` to `/documents/your-file.pdf` and `status` to an appropriate description. Files are copied into the export, and document links automatically respect the GitHub Pages base path. External HTTPS document URLs also work. A `null` URL displays “Awaiting hospital document” without a broken download link.

Only document entries present in the JSON are displayed. To hide a document, omit its entry from the relevant `documents` array; adding it back restores its card automatically. The Pharmacy NOC is currently omitted, while the Pharmacy licence remains visible.

### Color theme

The header's appearance button offers **Light**, **Dark** and **System**. First visits follow the operating system's color scheme. An explicit choice is remembered in local storage across page navigation and later visits; choosing System resumes following system changes. The theme is applied before hydration to avoid a flash of the wrong palette. This runs entirely in the browser and works with the static export.

### Search engines and social sharing

All eight public pages export unique titles and descriptions, canonical URLs, Open Graph tags and Twitter large-image cards in their static HTML. The social preview image always uses `media.image`, currently the supplied hospital photograph. Hospital and website JSON-LD uses the configured name, photo, address and available contact details. Keep `hospital.postalAddress` in sync with the visible `hospital.address`; no consultation hours, ratings or medical specialties are invented for structured data.

`sitemap.xml` lists every public page and department. `robots.txt` allows crawling and references that sitemap; 404 pages remain `noindex`. On a GitHub Pages project site, this robots file lives beneath the repository subpath. Crawlers only apply robots rules served from the domain root, so the domain owner's root robots file remains authoritative. The sitemap can still be submitted directly to a search engine.

`seo.siteUrl` is set to `https://zebahospital.com/` and is the source for canonical URLs, Open Graph URLs, the sitemap and structured data. The deployment workflow uses this JSON value, so a GitHub Pages URL cannot overwrite the chosen domain. An explicit `NEXT_PUBLIC_SITE_URL` build-time environment variable remains available for other deployments. URLs use the public site address even when previewed on localhost.

For GitHub Pages, set **Settings → Pages → Custom domain** to `zebahospital.com` and configure the domain's DNS for GitHub Pages. The workflow reads the correct asset base path from the Pages settings; a custom domain serves the site from `/`. Custom Actions deployments configure the domain in GitHub's Pages settings rather than a `CNAME` file.

Run `npm run check:seo` after building to verify the exported metadata, hospital image, unique descriptions, structured address, sitemap coverage and 404 indexing. The deployment workflow runs this check before uploading the site. After publishing content or metadata updates, crawlers and social networks may need time to refresh their cached previews.

### Appointment requests

The form validates details and prepares a request that visitors can review and copy. Personal details remain in memory in the browser tab; the website does not transmit or persist them. It explicitly states that no appointment has been booked or sent. Set `hospital.email` to enable an email link, `hospital.phone` to enable click-to-call, or `hospital.bookingUrl` to link to an actual external booking system. An email link opens the visitor’s mail app; delivery and appointment confirmation happen outside this static website.

### Sample media

The supplied hospital photograph in `media.image` is used on Home and About. Doctor photos use each doctor's `image`. Department cover photos use each department's `image`; gallery photos/videos use `url` and `thumbnail`. Imaging still has a clearly labelled placeholder until its own photograph is supplied. Each `sample` flag controls its own label, so real photos are displayed without sample labels or color blending. For local media paths, use `/your-file.jpg` to account for a project base path. The video URL in `media.video` remains available for future gallery entries.

## GitHub Pages

The included `.github/workflows/deploy.yml` builds and deploys pushes to `main`. In the repository, choose **Settings → Pages → Source → GitHub Actions**. The workflow detects the Pages base path automatically, including repository subpaths and custom-domain/root deployments. If your default branch differs, update the workflow branch.

For a manual project-site build:

```sh
NEXT_PUBLIC_BASE_PATH=/your-repository npm run build
```

Use an empty base path for a root site or custom domain. Deploy the contents of `out/` to your static host. `trailingSlash: true` creates a directory and `index.html` for every route so direct page visits work on GitHub Pages. `public/.nojekyll` ensures that Next.js assets are served when publishing from a branch.

The production build uses Next.js's supported Webpack compiler so it also works in environments that restrict the local worker ports used by Turbopack.
