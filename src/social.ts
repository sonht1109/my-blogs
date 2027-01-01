import type { Metadata } from "next";

export function socialMetadata(url = "/large-preview.png", alt = "sonht") {
  const images = [{ url, alt }];
  return {
    openGraph: { siteName: "Blog created by sonht1109", images },
    twitter: { card: "summary_large_image", site: "@sonht1109", images },
  } satisfies Metadata;
}
