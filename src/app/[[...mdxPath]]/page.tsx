import type { MDXComponents } from "nextra/mdx-components";
import { generateStaticParamsFor, importPage } from "nextra/pages";
import CommentSection from "@/components/comment-section";
import { useMDXComponents as getMDXComponents } from "@/mdx-components";
import { socialMetadata } from "@/social";

export const generateStaticParams = generateStaticParamsFor("mdxPath");
export const dynamicParams = false;

type Props = { params: Promise<{ mdxPath?: string[] }> };

export async function generateMetadata({ params }: Props) {
  const { mdxPath } = await params;
  const { metadata } = await importPage(mdxPath);
  if (mdxPath?.[0] !== "posts" || !mdxPath[1]) return metadata;

  return {
    ...metadata,
    ...socialMetadata(`/og/${mdxPath[1]}/image.png`, `sonht | ${metadata.title}`),
  };
}

const components: MDXComponents = getMDXComponents();
const Wrapper = components.wrapper!;

export default async function Page({ params }: Props) {
  const { mdxPath } = await params;
  const { default: Content, ...page } = await importPage(mdxPath);

  if (mdxPath?.[0] !== "posts") return <Content />;

  return (
    <Wrapper {...page}>
      <Content />
      <section data-pagefind-ignore="all">
        <hr />
        <p>Thank you for reading. Welcome all your comments/feedbacks.</p>
        <CommentSection />
      </section>
    </Wrapper>
  );
}
