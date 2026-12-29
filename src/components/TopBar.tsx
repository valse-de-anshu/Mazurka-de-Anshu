import { FILTER_OPTIONS, type TileCategory } from '../data/profile';

interface TopBarProps {
  activeCategory: TileCategory;
  onSelectCategory: (category: TileCategory) => void;
}

export function TopBar({ activeCategory, onSelectCategory }: TopBarProps) {
  const activeIndex = Math.max(
    0,
    FILTER_OPTIONS.findIndex((option) => option.id === activeCategory),
  );

  return (
    <header className="pointer-events-none sticky top-4 z-40 hidden justify-center px-6 md:flex">
      <div className="nav-dock pointer-events-auto relative rounded-full p-1.5 backdrop-blur-2xl backdrop-saturate-150">
        {/* Subtle top amber candlelight shimmer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber)]/55 to-transparent"
        />

        <nav
          aria-label="Filter links"
          className="relative grid w-[336px] grid-cols-4 items-center"
        >
          {/* Fluid sliding frosted glass active capsule */}
          <span
            aria-hidden="true"
            className="nav-dock-pill pointer-events-none absolute bottom-0 left-0 top-0 w-1/4 rounded-full"
            style={{
              transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
            }}
          />

          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(option.id)}
                className={`font-dreaming relative z-10 inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full text-[14px] font-normal tracking-[0.03em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/75 ${
                  isActive
                    ? 'text-[var(--color-cream)]'
                    : 'text-[var(--color-ashes)]/72 hover:text-[var(--color-cream)]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[#E5B88E] shadow-[0_0_6px_rgba(229,184,142,0.85)]"
                  />
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
