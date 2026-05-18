import Image from 'next/image'

// ─── TYPES ────────────────────────────────────────────────────────────────────

export interface CaseStudyImage {
  src: string
  alt: string
  /** Renders below the image, constrained to the image's own width */
  caption?: string
  /**
   * Natural pixel width of the source image file.
   * Next.js uses this (with height) to calculate the aspect ratio so the
   * rendered height scales proportionally as the container width changes.
   * Find this in Figma (W field on the image layer) or your file's properties.
   * Defaults to 1600 if omitted — giving a 16:9 ratio with the default height.
   */
  width?: number
  /**
   * Natural pixel height of the source image file.
   * Defaults to 900 if omitted (16:9 with the default width above).
   */
  height?: number
}

interface ImageGridProps {
  /**
   * Pass 1 image for a full-width single image.
   * Pass 2 images for a side-by-side grid.
   *
   * The tuple type enforces the 1–2 image constraint at the call site.
   */
  images: [CaseStudyImage] | [CaseStudyImage, CaseStudyImage]
}

// ─── SHARED IMAGE CARD ────────────────────────────────────────────────────────

/**
 * A single image card: image at its natural aspect ratio + optional caption.
 *
 * Width fills the parent container. Height is derived automatically from the
 * image's intrinsic width/height ratio — no fixed pixel height is set.
 * The image scales correctly at every viewport width.
 *
 * Provide width + height matching your actual source file dimensions for the
 * most accurate aspect ratio. The 1600 × 900 defaults work fine for 16:9 assets.
 */
function ImageCard({
  image,
  sizes,
}: {
  image: CaseStudyImage
  sizes: string
}) {
  return (
    <figure className="flex flex-col gap-2">
      {/*
        Media container — background, padding, and corner rounding live here.
        ↓ Edit bg-[#F9F9F9] to change the container background colour.
        ↓ Edit rounded-[8px] to change corner rounding.
        ↓ Edit p-2 (= 8px) to change the margin around the image.
      */}
      <div className="bg-[#F9F9F9] rounded-[8px] p-2">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width ?? 1600}
          height={image.height ?? 900}
          // w-full fills the container's content box (total width − 16px of padding).
          // h-auto scales height proportionally — container height = image height + 16px.
          // rounded gives the image soft inner corners against the container background.
          className="w-full h-auto rounded block"
          sizes={sizes}
        />
      </div>

      {image.caption && (
        <figcaption className="font-inter-16 text-[#555555] leading-[1.5]">
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────

/**
 * Responsive image grid for case study sections.
 *
 * Single image  → fills the full 712px content column at its natural ratio.
 * Two images    → side by side on md+ (each ~348px = (712 - 16) / 2),
 *                 stacked full-width on mobile.
 *
 * Captions are scoped to each image card's width, not the full column.
 */
export default function ImageGrid({ images }: ImageGridProps) {
  if (images.length === 1) {
    return (
      <ImageCard
        image={images[0]}
        sizes="(max-width: 768px) 100vw, 712px"
      />
    )
  }

  // Two-image grid
  return (
    <div className="flex flex-col md:flex-row gap-4">
      {images.map((image, index) => (
        <div key={index} className="flex-1 min-w-0">
          <ImageCard
            image={image}
            sizes="(max-width: 768px) 100vw, 348px"
          />
        </div>
      ))}
    </div>
  )
}