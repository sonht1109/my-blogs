import nextra from "nextra";

const withNextra = nextra({
  defaultShowCopyCode: true,
  readingTime: true,
});

export default withNextra({
  ...(process.env.STATIC_EXPORT === "1" && {
    output: "export",
    images: { unoptimized: true },
  }),
});
