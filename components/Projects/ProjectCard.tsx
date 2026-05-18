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
    <article className="flex flex-col">

      {/* ── Image block ─────────────────────────────────────────────────────── */}
      <figure className={`w-full ${imageHeight} bg-neutral-200 rounded-lg overflow-hidden m-0`}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        ) : null}
        {/* Placeholder shown when no imageSrc is provided — remove once real
            images are supplied. */}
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

        {/* Case study link — Geist Mono 14px, #6D5764 */}
        <Link
          href={linkHref}
          className="flex items-center gap-1 font-geist-14 transition-opacity duration-200 hover:opacity-60"
          style={{ color: '#6D5764' }}
        >
          <span>{linkText}</span>
          {/* Icon container — 14×14px as per spec */}
          <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
          </span>
        </Link>

      </div>
    </article>
  );
}
