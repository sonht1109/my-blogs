import Giscus from "@giscus/react";
import { useRouter } from "next/router";
import { useTheme } from "nextra-theme-blog";

const CommentSection = () => {
  const { pathname } = useRouter();
  const { resolvedTheme } = useTheme();

  return (
    <Giscus
      key={pathname}
      repo="sonht1109/my-blogs"
      repoId="R_kgDOK59eEw"
      category="Announcements"
      categoryId="DIC_kwDOK59eE84DO5X1"
      mapping="pathname"
      strict="1"
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      loading="lazy"
    />
  );
};

export default CommentSection;
