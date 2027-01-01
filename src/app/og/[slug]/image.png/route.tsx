import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getPosts } from "@/posts";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map(({ route }) => ({
    slug: route.slice("/posts/".length),
  }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/og/[slug]/image.png">
) {
  const { slug } = await params;
  const post = (await getPosts()).find(({ route }) => route === `/posts/${slug}`);
  if (!post) notFound();

  const { title } = post.frontMatter;
  const [logo, font] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.png")),
    readFile(join(process.cwd(), "src/fonts/LiberationSans-Bold.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        // Match large-preview.png over white, even in dark-mode link previews.
        backgroundImage:
          "linear-gradient(45deg, #7a7acf 5%, #a4a3e1 25%, #c6c4ef 50%, #e5e4f9 75%, #fbfafe 95%)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders a PNG. */}
      <img
        src={`data:image/png;base64,${logo.toString("base64")}`}
        alt="sonht"
        width={250}
        height={120}
        style={{ marginLeft: -44, marginRight: 4 }}
      />
      <div
        style={{
          maxWidth: 790,
          paddingLeft: 48,
          borderLeft: "4px solid rgba(8,8,16,0.7)",
          color: "#080810",
          fontSize: Math.min(72, Math.round(435 / Math.sqrt(title.length))),
          fontWeight: 700,
          letterSpacing: "-0.035em",
          lineHeight: 1.12,
          textWrap: title.includes("/") ? "wrap" : "balance",
        }}
      >
        {title}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Liberation Sans", data: font, weight: 700 }],
    }
  );
}
