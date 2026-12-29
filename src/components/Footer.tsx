import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { BentoTile, ProfileConfig } from '../data/profile';

interface FooterProps {
  profile: ProfileConfig;
  tiles: BentoTile[];
}

interface FooterLink {
  label: string;
  url: string;
}

function buildFooterGroups(profile: ProfileConfig, tiles: BentoTile[]) {
  const byId = new Map(tiles.map((t) => [t.id, t]));

  const primary: FooterLink[] = [
    { label: 'YouTube', url: profile.youtubeUrl },
    { label: 'Instagram', url: profile.instagramUrl },
    { label: 'Discord', url: profile.discordUrl },
    { label: 'Pinterest', url: byId.get('pinterest')?.url ?? '' },
  ].filter((item) => Boolean(item.url));

  const secondary: FooterLink[] = [
    { label: 'X', url: byId.get('x')?.url ?? '' },
    { label: 'Workspace', url: byId.get('github')?.url ?? '' },
    { label: 'Support me', url: byId.get('coffee')?.url ?? '' },
    { label: 'Email', url: profile.gmailComposeUrl },
  ].filter((item) => Boolean(item.url));

  return { primary, secondary };
}

export function Footer({ profile, tiles }: FooterProps) {
  const { primary, secondary } = buildFooterGroups(profile, tiles);

  return (
    <footer className="relative mt-10 px-4 pb-10 pt-4 md:mt-14 md:px-8 md:pb-12 md:pt-6">
      <div className="mx-auto w-full max-w-[1220px]">
        {/* Full-width hairline with centered warm amber glint */}
        <div
          aria-hidden="true"
          className="pointer-events-none mb-10 flex items-center gap-4 md:mb-12"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--color-cream)]/14 to-[var(--color-cream)]/20" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[var(--color-amber)]/55 bg-[var(--color-amber)]/20" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--color-cream)]/14 to-[var(--color-cream)]/20" />
        </div>

        {/* Main 2-zone editorial sign-off */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-12">
          {/* Left: Wordmark + quietly faded philosophy */}
          <div className="space-y-4 md:col-span-7">
            <a
              href="#top"
              className="font-dreaming inline-block text-[clamp(1.65rem,2.6vw,2.1rem)] font-normal leading-none tracking-[0.02em] text-[var(--color-cream)] transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45 focus-visible:rounded"
            >
              {profile.wordmark}
            </a>

            <p className="font-dreaming max-w-[44ch] text-balance bg-gradient-to-b from-[var(--color-cream)]/82 via-[var(--color-cream)]/58 to-[var(--color-cream)]/32 bg-clip-text text-[clamp(1.15rem,1.9vw,1.48rem)] font-normal italic leading-[1.46] tracking-[0.01em] text-transparent">
              “The ink dries. The crowd moves on. Only the reader keeps the epilogue.”
            </p>

            <p className="max-w-[44ch] text-[12.5px] leading-relaxed text-[var(--color-ashes)]/62">
              An archive for stories that refuse to fade.
            </p>
          </div>

          {/* Right: Clean typographic link directory */}
          <nav
            aria-label="Footer links"
            className="grid grid-cols-2 gap-8 md:col-span-5 md:justify-self-end md:gap-14"
          >
            <div className="space-y-3">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#E5C6AE]/78">
                Watch &amp; Read
              </p>
              <ul className="space-y-2">
                {primary.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 text-[13px] text-[#E8DDD1]/78 transition-colors duration-150 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45 focus-visible:rounded"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-3 w-3 text-[var(--color-ashes)]/42 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#E5C6AE]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[#E5C6AE]/78">
                Elsewhere
              </p>
              <ul className="space-y-2">
                {secondary.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 text-[13px] text-[#E8DDD1]/78 transition-colors duration-150 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45 focus-visible:rounded"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-3 w-3 text-[var(--color-ashes)]/42 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#E5C6AE]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Bottom colophon bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-cream)]/[0.1] pt-5 font-mono-meta text-[10.5px] tracking-[0.14em] text-[var(--color-ashes)]/56 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="uppercase">{profile.footerNote}</span>
            <span aria-hidden="true" className="text-[var(--color-amber)]/48">·</span>
            <span className="tracking-[0.06em]">{profile.handle}</span>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[32px] items-center gap-1.5 uppercase transition-colors duration-150 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45 focus-visible:rounded"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3 text-[#E5C6AE]/75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
