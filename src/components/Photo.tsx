import { PHOTOS, type Photo } from "@/data/photos";

/**
 * Responsive photo: AVIF → WebP → JPG, srcset capped at the native
 * width — never upscaled. width/height are always set (zero CLS).
 *
 * - `eager`: hero/LCP image — fetchPriority high + preload link
 *   (React hoists the <link> into <head>). Everything else lazy.
 * - `sizes`: CSS width the image renders at, per viewport. Defaults
 *   to the native width (the largest slot the photo is shown in).
 * - Art direction: when the photo has a `mobileSlug` (the hero
 *   Medusa, 2026-12-08), a portrait crop is served on small screens
 *   via <source media="(max-width: 640px)">, and the preload is
 *   split by the same media queries so only one variant is fetched.
 */
export default function Photo({
  photo,
  sizes,
  eager = false,
  className,
  figureClassName,
  caption,
  captionClassName = "mt-2 text-sm leading-relaxed text-slate-600",
}: {
  photo: Photo;
  sizes?: string;
  eager?: boolean;
  className?: string;
  figureClassName?: string;
  caption?: string;
  captionClassName?: string;
}) {
  const srcset = (ext: string) =>
    photo.widths
      .map((w) => `/images/${photo.slug}-${w}.${ext} ${w}w`)
      .join(", ");
  const fallback = `/images/${photo.slug}-${photo.nativeW}.jpg`;
  const sizesAttr = sizes ?? `${photo.nativeW}px`;
  const mobile = photo.mobileSlug
    ? PHOTOS.find((p) => p.slug === photo.mobileSlug)
    : undefined;
  const mobileSrcset = (ext: string) =>
    mobile
      ? mobile.widths
          .map((w) => `/images/${mobile.slug}-${w}.${ext} ${w}w`)
          .join(", ")
      : "";

  return (
    <figure className={figureClassName}>
      {eager && mobile && (
        <>
          <link
            rel="preload"
            as="image"
            type="image/avif"
            media="(max-width: 640px)"
            imageSrcSet={mobileSrcset("avif")}
            imageSizes="100vw"
            fetchPriority="high"
          />
          <link
            rel="preload"
            as="image"
            type="image/avif"
            media="(min-width: 641px)"
            imageSrcSet={srcset("avif")}
            imageSizes={sizesAttr}
            fetchPriority="high"
          />
        </>
      )}
      {eager && !mobile && (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href={`/images/${photo.slug}-${photo.nativeW}.avif`}
          fetchPriority="high"
        />
      )}
      <picture>
        {mobile && (
          <>
            <source
              type="image/avif"
              media="(max-width: 640px)"
              srcSet={mobileSrcset("avif")}
              sizes="100vw"
            />
            <source
              type="image/webp"
              media="(max-width: 640px)"
              srcSet={mobileSrcset("webp")}
              sizes="100vw"
            />
            <source
              type="image/jpeg"
              media="(max-width: 640px)"
              srcSet={mobileSrcset("jpg")}
              sizes="100vw"
            />
          </>
        )}
        <source type="image/avif" srcSet={srcset("avif")} sizes={sizesAttr} />
        <source type="image/webp" srcSet={srcset("webp")} sizes={sizesAttr} />
        <source type="image/jpeg" srcSet={srcset("jpg")} sizes={sizesAttr} />
        <img
          src={fallback}
          width={photo.nativeW}
          height={photo.nativeH}
          alt={photo.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : "low"}
          className={className}
        />
      </picture>
      {caption && (
        <figcaption className={captionClassName}>{caption}</figcaption>
      )}
    </figure>
  );
}
