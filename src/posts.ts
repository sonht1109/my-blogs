import type { MdxFile } from "nextra";
import { getPageMap } from "nextra/page-map";

export const siteUrl = "https://blogs.sonht.top";

export async function getPosts() {
  const pages = await getPageMap("/posts");
  return pages
    .filter(
      (page): page is Required<MdxFile> =>
        "frontMatter" in page && !!page.frontMatter?.date
    )
    .sort(
      (a, b) => +new Date(b.frontMatter.date) - +new Date(a.frontMatter.date)
    );
}
