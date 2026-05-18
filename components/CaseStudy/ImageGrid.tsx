import Image from 'next/image'

// ─── TYPES ────────────────────────────────────────────────────────────────────

export interface CaseStudyImage {
  src: string
  alt: string
  /** Renders below the image, constrained to the image's own width */
  caption?: string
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
 * A single image card: fixed 240px tall image + optional caption.
 * Width is determined by the parent (full-width or flex-1).
 * Caption inherits the image's width since they share the same flex item.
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
      {/* Fixed-height image container. next/image fill fills this container. */}
      <div className="relative w-full h-[240px] overflow-hidden rounded-lg bg-[#F0F0F0]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes={sizes}
        />
      </div>

      {image.caption && (
        <figcaption className="font-inter-14 text-[#999999] leading-[1.5]">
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
 * Single image  → fills the full 712px content column.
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
            // Each card is ~50% of the content column minus the gap
            sizes="(max-width: 768px) 100vw, 348px"
          />
        </div>
      ))}
    </div>
  )
}
