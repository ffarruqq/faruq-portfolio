interface HamburgerButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * HamburgerButton — three-bar icon that animates into an × on open.
 *
 * Animation logic:
 * - Bar 1 translates down 7px then rotates 45deg
 * - Bar 2 fades and scales out (disappears)
 * - Bar 3 translates up 7px then rotates -45deg
 *
 * The 7px offset = gap between bars (6px) + bar height (1px) / 2 × 2
 * This perfectly merges bars 1 and 3 at the vertical center.
 */
export default function HamburgerButton({ isOpen, onToggle }: HamburgerButtonProps) {
  return (
    <button
      className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 rounded-sm"
      onClick={onToggle}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
    >
      {/* Bar 1 */}
      <span
        className="block w-6 h-px bg-gray-900 transition-all duration-300 ease-in-out origin-center"
        style={{
          transform: isOpen ? 'translateY(7px) rotate(45deg)' : undefined,
        }}
      />
      {/* Bar 2 */}
      <span
        className="block w-6 h-px bg-gray-900 transition-all duration-300 ease-in-out"
        style={{
          opacity: isOpen ? 0 : 1,
          transform: isOpen ? 'scaleX(0)' : undefined,
        }}
      />
      {/* Bar 3 */}
      <span
        className="block w-6 h-px bg-gray-900 transition-all duration-300 ease-in-out origin-center"
        style={{
          transform: isOpen ? 'translateY(-7px) rotate(-45deg)' : undefined,
        }}
      />
    </button>
  );
}