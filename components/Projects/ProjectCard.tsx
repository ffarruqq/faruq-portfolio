import Link from 'next/link';
import { ArrowRight } from '@untitledui-pro/icons/line';

// ─── Types ────────────────────────────────────────────────────────────────────

type ProjectCardSize = 'large' | 'small';

interface ProjectCardProps {
  title: string;
  linkText: string;
  linkHref: string;
  size: ProjectCardSize;
  imageSrc?: string;
  imageAlt?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProjectCard({
  title,
  linkText,
  linkHref,
  size,
  imageSrc,
  imageAlt = '',
}: ProjectCardProps) {
  /*
    Image heights — three responsive steps per card size.
 
    Large card:
      mobile  → h-[240px]  compact but readable on narrow screens
      tablet  → h-[420px]  taller to stay proportional at full column width
      desktop → h-[569px]  Figma spec
 
    Small cards:
      mobile  → h-[180px]
      tablet  → h-[340px]  taller at full column width
      desktop → h-[224px]  back to Figma spec (narrower 2fr column)
 
    Edit these values here to adjust any breakpoint independently.
  */
  const imageHeight =
    size === 'large'
      ? 'h-[240px] md:h-[420px] lg:h-[569px]'
      : 'h-[180px] md:h-[340px] lg:h-[224px]';
 
  const textWidth = size === 'large' ? 'w-full lg:max-w-[72.5%]' : 'w-full';
 
  return (
    /*
      Link wraps the full card — entire surface is clickable.
      `group` drives all child hover states via `group-hover:`.
    */
    <Link href={linkHref} className="group flex flex-col cursor-pointer">
      <article className="flex flex-col">
 
        {/* ── Image container ─────────────────────────────────────────────────
            bg-[#f9f9f9]  → background colour — edit here in one place
            rounded-lg    → 8px corners on the outer frame
            overflow-hidden → clips the image at the frame edges + corners
            pt-2 pl-2     → 8px margin on top and left only. The image
                            extends to the right and bottom edges, so those
                            sides appear cropped and the bg shows only on
                            the top and left — a more natural, offset crop.
 
            No hover padding change here. The padding stays constant so the
            visible margin is stable. The image scale on hover handles the
            reveal of what's hidden at the right and bottom.
        ────────────────────────────────────────────────────────────────────── */}
        <figure
          className={`
            w-full ${imageHeight} m-0
            bg-[#f9f9f9]
            rounded-lg
            overflow-hidden
            pt-2 pl-2
          `}
        >
          {/*
            Inner clip div:
            - overflow-hidden clips the scaled image during hover so it
              doesn't bleed outside the figure before the figure's own
              overflow-hidden catches it (belt-and-suspenders for Safari)
            - rounded-tl gives the image's top-left corner a soft curve
              where it sits against the visible margin. The other three
              corners extend to the frame edges and are rounded by the
              figure's overflow-hidden + rounded-lg.
          */}
          <div className="w-full h-full overflow-hidden rounded-tl">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                className={`
                  w-full h-full object-cover
                  scale-100
                  [@media(hover:hover)]:group-hover:scale-[1.03]
                  transition-transform duration-500 ease-in-out
                `}
              />
            ) : (
              /* Placeholder — remove once real images are in place */
              <div className="w-full h-full bg-neutral-200" />
            )}
          </div>
        </figure>

        {/* ── Text content ────────────────────────────────────────────────────── */}
        <div className={`flex flex-col gap-3 pt-4 ${textWidth}`}>

          {/* Project title — Inter Tight 16px, #212121 */}
          <h3
            className="font-inter-16 font-medium m-0"
            style={{ color: '#212121' }}
          >
            {title}
          </h3>

          {/*
            Rendered as <span> not <a> — the outer Link handles navigation.
            Styling is identical to before; it still looks and reads as a link.
          */}
          <span
            className="flex items-center gap-1 font-geist-14 transition-opacity duration-200 hover:opacity-60"
            style={{ color: '#6D5764' }}
          >
            <span>{linkText}</span>
            {/* Icon container — 14×14px as per spec */}
            <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </span>
          </span>

      </div>
    </article>
  </Link>
  );
}
