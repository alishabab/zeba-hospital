import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { assetPath, data } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${data.hospital.name} | Care that feels close to home`,
    template: `%s | ${data.hospital.name}`,
  },
  description: data.hospital.description,
  icons: { icon: assetPath(data.hospital.logo), apple: assetPath(data.hospital.logo) },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2459d3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
