import type { MetaRecord } from "nextra";

export default {
  index: { type: "page", title: "Home" },
  posts: { type: "page", title: "Posts" },
  about: { type: "page", title: "About" },
} satisfies MetaRecord;
