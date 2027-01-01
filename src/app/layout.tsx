import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Head, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import { Layout, Navbar, ThemeSwitch } from "nextra-theme-blog";
import GoogleAnalytics from "@/components/ga";
import SiteFooter from "@/components/SiteFooter";
import { siteUrl } from "@/posts";
import "nextra-theme-blog/style.css";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Blog created by sonht1109", template: "%s – sonht1109" },
  description: "Collection of software development knowledge.",
  authors: [{ name: "sonht1109" }],
  icons: { icon: "/favicon.png" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    siteName: "Blog created by sonht1109",
    images: ["/large-preview.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sonht1109",
    images: ["/large-preview.png"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head />
      <body>
        <Layout>
          <Navbar pageMap={await getPageMap()}>
            <Search placeholder="Search posts…" aria-label="Search posts" />
            <ThemeSwitch />
          </Navbar>
          <main>{children}</main>
          <SiteFooter />
        </Layout>
        <GoogleAnalytics gaId="G-PZZ787TZQ5" />
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
