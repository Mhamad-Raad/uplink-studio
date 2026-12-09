import images from "@/content/images.json";

type Manifest = Record<string, { width: number; height: number; widths: number[] }>;
const manifest = images as Manifest;

/**
 * <picture> with AVIF + WebP at the sizes scripts/images.mjs made. `src` is the manifest key,
 * e.g. "/img/work/water-factory/pallets". Width and height are set, so nothing shifts while loading.
 */
export function ResponsiveImage({
  src,
  alt,
  sizes = "(min-width: 960px) 880px, 100vw",
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const img = manifest[src];
  if (!img) throw new Error(`ResponsiveImage: ${src} is not in src/content/images.json (run pnpm images)`);
  const set = (ext: string) => img.widths.map((w) => `${src}-${w}.${ext} ${w}w`).join(", ");
  const fallback = `${src}-${img.widths.find((w) => w >= 960) ?? img.widths.at(-1)}.webp`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`block h-auto w-full ${className}`}
      />
    </picture>
  );
}
