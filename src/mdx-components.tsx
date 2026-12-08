import type { MDXComponents } from "mdx/types";

// Long-form text (case studies, privacy). Logical spacing only.
const components: MDXComponents = {
  h2: (p) => <h2 className="mt-12 text-[clamp(26px,3vw,36px)] leading-tight font-bold" {...p} />,
  h3: (p) => <h3 className="mt-8 text-2xl font-bold" {...p} />,
  p: (p) => <p className="mt-4 text-lg text-text-2" {...p} />,
  ul: (p) => <ul className="mt-4 list-disc space-y-2 ps-6 text-lg text-text-2 marker:text-accent" {...p} />,
  ol: (p) => (
    <ol className="mt-4 list-decimal space-y-2 ps-6 text-lg text-text-2 marker:text-accent" {...p} />
  ),
  a: (p) => <a className="text-accent underline underline-offset-4" {...p} />,
  strong: (p) => <strong className="text-text" {...p} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
