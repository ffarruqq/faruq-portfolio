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

// ─── Arrow Icon ───────────────────────────────────────────────────────────────

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProjectCard({
  title,
  linkText,
  linkHref,
  size,
  imageSrc,
  imageAlt = '',
}: ProjectCardProps) {
  // Size-driven class variants
  const imageHeight = size === 'large' ? 'h-[569px]' : 'h-[224px]';
  // Large card text is constrained to ~72.5% of its column (mirrors the
  // 516px/712px Figma ratio) so it scales proportionally at every desktop size.
  const textWidth = size === 'large' ? 'w-full lg:max-w-[72.5%]' : 'w-full';

  return (
     /*
      Link wraps the entire card so the whole surface is clickable.
      `group` here drives all child hover states via `group-hover:`.
      The inner "READ CASE STUDY" is a <span> — not a nested <a> — since
      card-level navigation already handles the click.
    */
    <Link href={linkHref} className="group flex flex-col cursor-pointer">
      <article className="flex flex-col">

         {/* ── Image container ─────────────────────────────────────────────────
            bg-[#f9f9f9]  → background you can edit here in one place
            p-2           → 8px border margin around the image at rest
            rounded-lg    → 8px corners on the outer container
            Hover (pointer devices only):
              p-1         → margin tightens to 4px
            [@media(hover:hover)]: ensures the hover effect is skipped on
            touch/mobile screens where hover doesn't apply.
        ────────────────────────────────────────────────────────────────────── */}
        <figure
          className={`
            w-full ${imageHeight} m-0
            bg-[#f9f9f9]
            rounded-lg
            p-2 [@media(hover:hover)]:group-hover:p-1
            transition-all duration-300 ease-in-out
          `}
        >
          {/*
            Inner clip div — overflow-hidden here is what keeps the scaled
            image from bleeding outside the rounded container edges.
            rounded corners are slightly tighter than the outer (4px vs 8px)
            to maintain visual continuity with the padding.
          */}

          <div className="w-full h-full overflow-hidden rounded">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={imageAlt}
                className={`
                  w-full h-full object-cover
                  scale-100 [@media(hover:hover)]:group-hover:scale-105
                  transition-transform duration-300 ease-in-out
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
