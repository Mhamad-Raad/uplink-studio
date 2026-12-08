export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="fixed start-4 top-4 z-50 -translate-y-24 rounded-full bg-accent px-5 py-3 font-bold text-bg no-underline focus:translate-y-0"
    >
      {label}
    </a>
  );
}
