import { useState } from 'react';
import { Mail } from 'lucide-react';
import type { ProfileConfig } from '../data/profile';
import { DiscordMark, InstagramMark, YouTubeMark } from './BrandIcons';

interface ProfileSidebarProps {
  profile: ProfileConfig;
}

export function ProfileSidebar({ profile }: ProfileSidebarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [pfpLoaded, setPfpLoaded] = useState(false);
  const [isGifToggled, setIsGifToggled] = useState(false);

  return (
    <aside className="w-full lg:sticky lg:top-24 lg:w-[320px] lg:shrink-0 lg:self-start">
      <div className="flex flex-col items-start animate-bento-in" style={{ animationDelay: '40ms' }}>
        <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-0">
          {/* Frosted glass portrait mat — crossfades to animated GIF on hover or tap */}
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isGifToggled}
            aria-label="Toggle animated portrait"
            onClick={() => setIsGifToggled((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsGifToggled((prev) => !prev);
              }
            }}
            className="portrait-float group/pfp relative w-[72px] shrink-0 cursor-pointer select-none sm:w-24 lg:mb-6 lg:w-44"
          >
            <div
              aria-hidden="true"
              className="absolute -top-2 left-1/2 z-20 h-3 w-9 -translate-x-1/2 rotate-[-3deg] rounded-[2px] border border-[var(--color-cream)]/20 bg-[var(--color-cream)]/24 shadow-sm lg:-top-2.5 lg:h-5 lg:w-14"
            />
            <div className="glass-smoke overflow-hidden rounded-[20px] p-1 transition-[border-color,box-shadow] duration-300 ease-out group-hover/pfp:border-[var(--color-amber)]/45 group-hover/pfp:shadow-[0_14px_30px_-14px_rgba(199,139,94,0.45)] sm:rounded-[22px] sm:p-1.5 lg:rounded-[26px] lg:p-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-[#140D10] sm:rounded-[17px] lg:rounded-[19px]">
                {imgFailed ? (
                  <div className="flex h-full w-full items-center justify-center font-elsie text-3xl text-[var(--color-cream)] lg:text-4xl">
                    {profile.name.slice(0, 1)}
                  </div>
                ) : (
                  <>
                    <img
                      src={profile.avatarUrl}
                      alt={profile.avatarAlt}
                      referrerPolicy="no-referrer"
                      onLoad={() => setPfpLoaded(true)}
                      onError={() => setImgFailed(true)}
                      className={`h-full w-full object-cover object-top transition-opacity duration-300 ease-out group-hover/pfp:opacity-0 ${
                        !pfpLoaded || isGifToggled ? 'opacity-0' : 'opacity-100'
                      }`}
                    />
                    <img
                      src={profile.avatarHoverUrl}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      decoding="async"
                      className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ease-out group-hover/pfp:opacity-100 ${
                        isGifToggled ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Display identity */}
          <div className="space-y-0.5 sm:space-y-1 lg:space-y-1.5">
            <h1 className="font-elsie text-balance text-[clamp(2.05rem,4.6vw,3.6rem)] font-normal leading-[1.02] tracking-tight text-[var(--color-cream)]">
              {profile.name}
            </h1>
            <p className="font-mono-meta text-[12.5px] text-[var(--color-ashes)] sm:text-[13px]">
              {profile.handle}
            </p>
          </div>
        </div>

        {/* Editorial epigraph bio quote */}
        <blockquote className="font-quote mt-3.5 max-w-[36ch] border-l border-[var(--color-amber)]/38 pl-3.5 text-[16.5px] font-normal italic leading-[1.48] text-[#F1E8DD]/92 sm:mt-4 sm:text-[17.5px] lg:max-w-[29ch] lg:text-[18.5px] lg:leading-[1.52]">
          {profile.bio}
        </blockquote>

        {/* Quiet unboxed metadata */}
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[var(--color-ashes)]/80 sm:mt-3 sm:text-[13px] lg:mt-4">
          {profile.disciplines.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </span>
          ))}
        </div>

        {/* Direct frosted glass quick-link buttons */}
        <div className="mt-4 flex items-center gap-2 sm:mt-5 sm:gap-2.5 lg:mt-7">
          <a
            href={profile.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open YouTube channel"
            className="bento-card glass-smoke inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[#EFC2C6] hover:bg-[var(--color-wine)]/45 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45"
          >
            <YouTubeMark className="h-[18px] w-[18px]" />
          </a>
          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Instagram profile"
            className="bento-card glass-smoke inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[var(--color-cream)]/92 hover:bg-[var(--color-amber)]/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45"
          >
            <InstagramMark className="h-[18px] w-[18px]" />
          </a>
          <a
            href={profile.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Discord server"
            className="bento-card glass-smoke inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[#EFC2C6] hover:bg-[var(--color-wine)]/45 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45"
          >
            <DiscordMark className="h-[18px] w-[18px]" />
          </a>
          <a
            href={profile.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Write email in Gmail"
            className="bento-card glass-smoke inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[var(--color-cream)]/92 hover:bg-[var(--color-juniper)]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/45"
          >
            <Mail className="h-[17px] w-[17px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
