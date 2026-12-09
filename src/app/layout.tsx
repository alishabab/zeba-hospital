import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { assetPath, data } from "@/lib/data";
import { hospitalStructuredData, pageMetadata, siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata("home"),
  metadataBase: siteUrl,
  applicationName: data.hospital.name,
  robots: { index: true, follow: true },
  icons: { icon: assetPath(data.hospital.logo), apple: assetPath(data.hospital.logo) },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2459d3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(hospitalStructuredData()).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
