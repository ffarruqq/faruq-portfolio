// ─── TYPES ────────────────────────────────────────────────────────────────────

export interface UserTypeCardData {
  title: string
  description: string
  /** Short initials rendered as a large watermark (e.g. 'FI', 'SI', 'A') */
  initials: string
  /** 1 = pink (#F4EBEB), 2 = peach (#F3E9E2), 3 = lilac (#F1E9EE) */
  variant: 1 | 2 | 3
}

interface UserTypeCardsProps {
  cards: UserTypeCardData[]
}

// ─── SVG BACKGROUNDS ──────────────────────────────────────────────────────────
// Each SVG is the original Figma export: a tilted rectangle with a circular
// hole punched at the top-right corner. preserveAspectRatio="xMidYMid slice"
// scales the shape to fill the card container without distorting its tilt angle.

function Bg1() {
  return (
    <svg
      width="100%" height="100%"
      viewBox="0 0 261 169"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0"
      aria-hidden="true"
    >
      <path
        d="M247.574 0.00488281C251.99 -0.149308 255.694 3.30531 255.849
           7.7207L260.874 151.634C261.028 156.049 257.574 159.753 253.158
           159.907L13.3047 168.283C8.88911 168.437 5.18447 164.983 5.03027
           160.567L0.00488281 16.6553C-0.149259 12.2398 3.30519 8.5351
           7.7207 8.38086L247.574 0.00488281ZM242.286 8.14453C239.525
           8.14471 237.286 10.3833 237.286 13.1445C237.286 15.9058 239.525
           18.1443 242.286 18.1445C245.048 18.1445 247.286 15.906 247.286
           13.1445C247.286 10.3831 245.048 8.14453 242.286 8.14453Z"
        fill="#F4EBEB"
      />
    </svg>
  )
}

function Bg2() {
  return (
    <svg
      width="100%" height="100%"
      viewBox="0 0 261 169"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0"
      aria-hidden="true"
    >
      <path
        d="M247.574 0.00488281C251.99 -0.149308 255.694 3.30531 255.849
           7.7207L260.874 151.634C261.028 156.049 257.574 159.753 253.158
           159.907L13.3047 168.283C8.88911 168.437 5.18447 164.983 5.03027
           160.567L0.00488281 16.6553C-0.149259 12.2398 3.30519 8.5351
           7.7207 8.38086L247.574 0.00488281ZM241.858 8.14453C239.097
           8.14458 236.858 10.3832 236.858 13.1445C236.858 15.9059 239.097
           18.1445 241.858 18.1445C244.62 18.1445 246.858 15.906 246.858
           13.1445C246.858 10.3831 244.62 8.14453 241.858 8.14453Z"
        fill="#F3E9E2"
      />
    </svg>
  )
}

function Bg3() {
  return (
    <svg
      width="100%" height="100%"
      viewBox="0 0 262 193"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0"
      aria-hidden="true"
    >
      <path
        d="M247.574 0.00488281C251.99 -0.149308 255.694 3.30531 255.849
           7.7207L261.712 175.619C261.866 180.035 258.412 183.739 253.996
           183.894L14.1426 192.269C9.72699 192.423 6.02236 188.968 5.86816
           184.553L0.00488281 16.6553C-0.149261 12.2398 3.30519 8.5351
           7.7207 8.38086L247.574 0.00488281ZM242.431 8.1377C239.669
           8.13774 237.431 10.3763 237.431 13.1377C237.431 15.8991 239.669
           18.1376 242.431 18.1377C245.192 18.1377 247.431 15.8991 247.431
           13.1377C247.431 10.3763 245.192 8.1377 242.431 8.1377Z"
        fill="#F1E9EE"
      />
    </svg>
  )
}

const BACKGROUNDS = { 1: Bg1, 2: Bg2, 3: Bg3 } as const

// ─── SINGLE CARD ──────────────────────────────────────────────────────────────

function UserTypeCard({ title, description, initials, variant }: UserTypeCardData) {
  const Background = BACKGROUNDS[variant]

  return (
    <div className="relative overflow-hidden rounded-xl min-h-[180px] p-6 flex flex-col gap-3">
      {/* Tilted rectangle SVG — fills the card as a background layer */}
      <Background />

      {/* Text content sits above the SVG */}
      <div className="relative z-10 flex flex-col gap-3">
        <h3 className="font-inter-16 font-semibold text-[#212121]">{title}</h3>
        <p className="font-inter-16 text-[#555555] leading-[1.7]">{description}</p>
      </div>

      {/* Large watermark initial — decorative, hidden from screen readers */}
      <span
        className="absolute bottom-3 right-4 font-inter-44 font-bold text-[#212121] opacity-[0.12] leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        {initials}
      </span>
    </div>
  )
}

// ─── GRID ─────────────────────────────────────────────────────────────────────

/**
 * Responsive grid of user-type cards.
 *
 * lg+  → 3 columns, all cards in one row
 * md   → 2 columns; if there's an odd card, it centers itself in the second row
 *        matching the width of its siblings above it
 * sm   → 1 column, full width stack
 *
 * To add or change cards, update the array passed from the page file.
 * Variant determines the SVG background colour (1/2/3).
 */
export default function UserTypeCards({ cards }: UserTypeCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card, index) => {
        // On md (2-col grid), the last card is alone in its row when the total
        // is odd. Center it and clamp its width to match the cards above.
        const isLastAndOdd =
          cards.length % 2 !== 0 && index === cards.length - 1

        return (
          <div
            key={index}
            className={
              isLastAndOdd
                ? // Span both columns but restrict width to ~50% (one column equivalent)
                  'md:col-span-2 md:w-[calc(50%-8px)] md:justify-self-center lg:col-span-1 lg:w-auto lg:justify-self-auto'
                : ''
            }
          >
            <UserTypeCard {...card} />
          </div>
        )
      })}
    </div>
  )
}
