import { memo, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Play,
  Volume2,
} from 'lucide-react';
import type { BentoTile, TileCategory } from '../data/profile';
import { getTileSpanClasses } from '../utils/links';
import {
  DiscordMark,
  GitHubMark,
  InstagramMark,
  PinterestMark,
  PostageStampAccent,
  WarmCoffeeIllustration,
  XMark,
  YouTubeMark,
} from './BrandIcons';

interface BentoGridProps {
  tiles: BentoTile[];
  activeCategory: TileCategory;
  activeKey: string;
  isPlayingVinyl: boolean;
  onToggleVinyl: () => void;
  copiedId: string | null;
  onCopyText: (id: string, value: string, label: string) => void;
  onInspectTile: (tile: BentoTile, entryId?: string) => void;
}

const RADIO_EMBERS = [
  { left: '12%', bottom: '18%', size: 4, drift: '10px', dur: '4.4s', delay: '0s' },
  { left: '28%', bottom: '24%', size: 3, drift: '-8px', dur: '5.1s', delay: '1.1s' },
  { left: '46%', bottom: '16%', size: 5, drift: '12px', dur: '4.8s', delay: '0.6s' },
  { left: '64%', bottom: '26%', size: 3, drift: '-10px', dur: '5.4s', delay: '1.8s' },
  { left: '80%', bottom: '20%', size: 4, drift: '7px', dur: '4.2s', delay: '2.3s' },
  { left: '20%', bottom: '58%', size: 3, drift: '-6px', dur: '5.8s', delay: '0.9s' },
  { left: '72%', bottom: '62%', size: 4, drift: '9px', dur: '4.9s', delay: '1.5s' },
];

const CARD_SPARKS = [
  { left: '18%', bottom: '22%', size: 3, drift: '7px', dur: '5.2s', delay: '0.2s' },
  { left: '54%', bottom: '16%', size: 4, drift: '-9px', dur: '6.1s', delay: '1.7s' },
  { left: '80%', bottom: '28%', size: 3, drift: '6px', dur: '5.5s', delay: '2.6s' },
];

export function BentoGrid({
  tiles,
  activeCategory,
  activeKey,
  isPlayingVinyl,
  onToggleVinyl,
  copiedId,
  onCopyText,
  onInspectTile,
}: BentoGridProps) {
  const activeCardRef = useRef<HTMLElement | null>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const pointerPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const resetActiveCard = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const card = activeCardRef.current;
    if (card) {
      delete card.dataset.tilting;
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
    }
    activeCardRef.current = null;
    cachedRectRef.current = null;
  };

  const applyTilt = () => {
    rafRef.current = 0;
    const card = activeCardRef.current;
    if (!card) return;
    const rect = cachedRectRef.current ?? card.getBoundingClientRect();
    cachedRectRef.current = rect;
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.max(0, Math.min(1, (pointerPosRef.current.x - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (pointerPosRef.current.y - rect.top) / rect.height));
    const isLarge = rect.width > 380;
    const maxTilt = isLarge ? 5.2 : 8.4;

    const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);
    const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2);

    card.dataset.tilting = 'true';
    card.style.setProperty('--rx', `${rx}deg`);
    card.style.setProperty('--ry', `${ry}deg`);
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  useEffect(() => {
    const invalidateRect = () => {
      cachedRectRef.current = null;
    };
    window.addEventListener('scroll', invalidateRect, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });
    return () => {
      window.removeEventListener('scroll', invalidateRect);
      window.removeEventListener('resize', invalidateRect);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const card = (event.target as HTMLElement | null)?.closest<HTMLElement>('.bento-card');
    if (!card) {
      if (activeCardRef.current) resetActiveCard();
      return;
    }

    if (card !== activeCardRef.current) {
      resetActiveCard();
      activeCardRef.current = card;
      cachedRectRef.current = card.getBoundingClientRect();
    }

    pointerPosRef.current = { x: event.clientX, y: event.clientY };
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(applyTilt);
    }
  };

  return (
    <section aria-label="Links and favorites" className="w-full min-w-0 flex-1">
      <div
        key={activeKey}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetActiveCard}
        onPointerDown={resetActiveCard}
        className="grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-[18px] [grid-auto-rows:minmax(146px,auto)] sm:[grid-auto-rows:minmax(154px,auto)]"
      >
        {tiles.map((tile, index) => (
          <TileCard
            key={tile.id}
            tile={tile}
            index={index}
            activeCategory={activeCategory}
            isPlayingVinyl={isPlayingVinyl}
            onToggleVinyl={onToggleVinyl}
            isCopied={copiedId === tile.id}
            onCopyText={onCopyText}
            onInspectTile={onInspectTile}
          />
        ))}
      </div>
    </section>
  );
}

interface TileCardProps {
  tile: BentoTile;
  index: number;
  activeCategory: TileCategory;
  isPlayingVinyl: boolean;
  onToggleVinyl: () => void;
  isCopied: boolean;
  onCopyText: (id: string, value: string, label: string) => void;
  onInspectTile: (tile: BentoTile, entryId?: string) => void;
}

const TileCard = memo(function TileCard({
  tile,
  index,
  activeCategory,
  isPlayingVinyl,
  onToggleVinyl,
  isCopied,
  onCopyText,
  onInspectTile,
}: TileCardProps) {
  const [primaryBroken, setPrimaryBroken] = useState(false);
  const [secondaryBroken, setSecondaryBroken] = useState(false);

  const spanClasses = getTileSpanClasses(tile, activeCategory);
  const delayStyle = {
    ['--reveal-delay' as string]: `${Math.min(index * 40, 360)}ms`,
  };

  if (tile.kind === 'youtube') {
    return (
      <a
        href={tile.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`bento-card animate-bento-in group relative flex min-h-[246px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--color-cream)]/20 bg-[#1B0D12] p-4 text-[var(--color-cream)] shadow-[0_18px_40px_-18px_rgba(12,6,12,0.72),inset_0_1px_0_rgba(255,248,240,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-[296px] sm:rounded-[26px] sm:p-6 md:min-h-[326px] ${spanClasses}`}
        style={delayStyle}
      >
        {!primaryBroken && tile.image ? (
          <img
            src={tile.image}
            alt="Withered Panel channel banner backdrop"
            referrerPolicy="no-referrer"
            onError={() => setPrimaryBroken(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="absolute inset-0 glass-wine" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2B0C14]/72 via-[#1A0D11]/58 to-[#12090C]/82"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-[18px] border border-[var(--color-cream)]/16"
        />

        {/* Subtle warm floating embers inside YouTube banner */}
        {CARD_SPARKS.map((spark) => (
          <span
            key={`${tile.id}-${spark.left}`}
            aria-hidden="true"
            className="card-spark z-[5]"
            style={{
              left: spark.left,
              bottom: spark.bottom,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              ['--drift-x' as string]: spark.drift,
              ['--dur' as string]: spark.dur,
              ['--delay' as string]: spark.delay,
            }}
          />
        ))}

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-cream)]/22 bg-[var(--color-wine)]/85 text-[var(--color-cream)] shadow-sm">
              <YouTubeMark className="h-[18px] w-[18px]" />
            </span>
            <span className="font-mono-meta text-xs tracking-wide text-[var(--color-cream)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
              {tile.handle}
            </span>
          </div>

          <span className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-cream)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative z-10 my-2 flex flex-col items-center justify-center gap-1.5 text-center"
        >
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.28em] text-[#E5C6AE]/90">
            Manga &amp; Manhua Recaps
          </span>
          <span className="font-elsie text-[clamp(2rem,3.4vw,2.75rem)] leading-none tracking-[0.04em] text-[var(--color-cream)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
            WITHERED PANEL
          </span>
          <span className="h-px w-20 bg-gradient-to-r from-transparent via-[var(--color-amber)]/80 to-transparent" />
        </div>

        <div className="relative z-10 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h2 className="sr-only">{tile.title}</h2>
            <p className="text-[13px] text-[var(--color-cream)]/82">
              {tile.subtitle}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-cream)]/35 bg-[var(--color-cream)]/90 text-[#46131C] shadow-lg transition-transform duration-300 ease-out group-hover:scale-110 sm:h-11 sm:w-11"
          >
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </div>
      </a>
    );
  }

  if (tile.kind === 'instagram') {
    const isCompactRow = activeCategory === 'social';
    return (
      <a
        href={tile.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`bento-card animate-bento-in glass-smoke group flex flex-col justify-between rounded-[26px] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:p-6 ${
          isCompactRow ? 'min-h-[154px]' : 'min-h-[296px] md:min-h-[326px]'
        } ${spanClasses}`}
        style={delayStyle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[var(--color-cream)]">
              <InstagramMark className="h-[18px] w-[18px] text-[#EBB8B0]" />
              <h2 className="font-caochella text-[1.7rem] font-normal leading-none tracking-tight">
                {tile.title}
              </h2>
            </div>
            <p className="font-mono-meta text-xs text-[var(--color-ashes)]">
              {tile.handle}
            </p>
          </div>

          <span className="glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-cream)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-3.5 grid min-h-0 flex-1 grid-cols-2 gap-3">
          <div className="relative overflow-hidden rounded-[18px] bg-[#ECEAE6] ring-1 ring-[var(--color-cream)]/16 transition-transform duration-300 ease-out group-hover:-rotate-[1.2deg]">
            {!primaryBroken && tile.image ? (
              <img
                src={tile.image}
                alt="Figure resting on white pages filled with Korean novel typography"
                referrerPolicy="no-referrer"
                onError={() => setPrimaryBroken(true)}
                className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 ${
                  isCompactRow ? 'min-h-[82px]' : 'min-h-[168px]'
                }`}
              />
            ) : (
              <div className="flex h-full min-h-[96px] items-center justify-center font-venice text-xl text-[var(--color-ashes)]">
                01
              </div>
            )}
          </div>

          <div className="relative overflow-hidden rounded-[18px] bg-[#0B0A0B] ring-1 ring-[var(--color-cream)]/16 transition-transform duration-300 ease-out group-hover:rotate-[1.2deg]">
            {!secondaryBroken && tile.secondaryImage ? (
              <img
                src={tile.secondaryImage}
                alt="Stippled black-and-white ink illustration of a spine dissolving into dark grain"
                referrerPolicy="no-referrer"
                onError={() => setSecondaryBroken(true)}
                className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 ${
                  isCompactRow ? 'min-h-[82px]' : 'min-h-[168px]'
                }`}
              />
            ) : (
              <div className="flex h-full min-h-[96px] items-center justify-center font-venice text-xl text-[var(--color-ashes)]">
                02
              </div>
            )}
          </div>
        </div>
      </a>
    );
  }

  if (tile.kind === 'discord') {
    return (
      <article
        className={`bento-card animate-bento-in glass-wine group relative flex min-h-[154px] cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] p-5 text-[var(--color-cream)] sm:p-6 ${spanClasses}`}
        style={delayStyle}
      >
        <a
          href={tile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Discord server"
          className="absolute inset-0 z-10 rounded-[26px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/70 focus-visible:ring-inset"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-dashed border-[#F2CFCB]/24 transition-colors duration-200 group-hover:border-[#F2CFCB]/45"
        />

        <div className="pointer-events-none relative flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5D2CE]/22 bg-[var(--color-cream)]/14 text-[var(--color-cream)] transition-transform duration-200 group-hover:scale-105">
              <DiscordMark className="h-5 w-5" />
            </span>
            <h2 className="font-italiana text-[1.85rem] font-normal leading-tight text-[var(--color-cream)]">
              {tile.title}
            </h2>
          </div>

          <span
            aria-hidden="true"
            className="glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--color-cream)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="relative mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:flex-nowrap">
          <p className="pointer-events-none max-w-[24ch] text-[13px] leading-snug text-[#F0DFDB]">
            {tile.subtitle}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onCopyText(tile.id, tile.copyValue ?? '', 'Discord invite copied');
            }}
            className="relative z-20 inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F5D8D4]/30 bg-[var(--color-cream)]/16 px-3.5 py-1.5 text-xs font-semibold text-[var(--color-cream)] transition-colors duration-150 hover:bg-[var(--color-cream)]/28 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/60"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tile.copyLabel}</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  }

  if (tile.kind === 'vinyl') {
    return (
      <article
        data-playing={isPlayingVinyl ? 'true' : 'false'}
        className={`bento-card animate-bento-in radio-chassis group relative flex min-h-[296px] flex-col justify-between overflow-hidden rounded-[24px] p-4 text-[var(--color-cream)] sm:min-h-[326px] sm:rounded-[26px] sm:p-6 ${spanClasses}`}
        style={delayStyle}
      >
        {/* Subtle warm ambient radial halo behind platter */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -left-8 top-6 h-48 w-48 rounded-full transition-opacity duration-700 ${
            isPlayingVinyl ? 'opacity-50' : 'opacity-20'
          }`}
          style={{
            background: 'radial-gradient(circle, rgba(214, 146, 94, 0.52) 0%, transparent 72%)',
          }}
        />

        {/* Ambient floating particles directly inside the turntable radio console */}
        {RADIO_EMBERS.map((ember) => (
          <span
            key={ember.left + ember.bottom}
            aria-hidden="true"
            className="radio-ember z-[4]"
            style={{
              left: ember.left,
              bottom: ember.bottom,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              ['--drift-x' as string]: ember.drift,
              ['--dur' as string]: ember.dur,
              ['--delay' as string]: ember.delay,
            }}
          />
        ))}

        {/* Vintage brass chassis corner screws */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-1.5 w-1.5 rounded-full bg-[#C7A183]/60 shadow-inner" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-[#C7A183]/60 shadow-inner" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-[#C7A183]/60 shadow-inner" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-[#C7A183]/60 shadow-inner" />

        {/* Refined minimal engraved status line */}
        <div className="relative z-10 flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <span
              data-playing={isPlayingVinyl ? 'true' : 'false'}
              aria-hidden="true"
              className="radio-led h-2 w-2 rounded-full border border-black/55"
            />
            <span
              className={`font-mono-meta text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                isPlayingVinyl ? 'text-[#F0C8A0]' : 'text-[#DFCDC2]/78'
              }`}
            >
              {isPlayingVinyl ? 'Playing' : 'Standby'}
            </span>
          </div>

          <span className="font-mono-meta text-[10px] tracking-[0.16em] text-[#CDB8A8]/72">
            STEREO · 98.4
          </span>
        </div>

        {/* Centerpiece: photorealistic real optical compact disc (CD) + S-shaped brushed-chrome tonearm */}
        <div className="relative z-10 mx-auto my-2 flex w-full max-w-[330px] items-center justify-center">
          <div className="relative aspect-[220/176] w-full max-w-[248px] sm:max-w-[274px]">
            {/* Platter well positioned to match SVG coordinates (center 84,88, radius 68) */}
            <div
              className="absolute overflow-hidden rounded-full bg-[#0A080A] shadow-[0_14px_30px_rgba(4,4,8,0.72),inset_0_2px_10px_rgba(0,0,0,0.9)] ring-1 ring-[#E8D8CA]/28"
              style={{
                left: `${((84 - 68) / 220) * 100}%`,
                top: `${((88 - 68) / 176) * 100}%`,
                width: `${((68 * 2) / 220) * 100}%`,
                height: `${((68 * 2) / 176) * 100}%`,
              }}
            >
              {/* Rotating sleek matte obsidian black optical CD surface */}
              <div
                data-playing={isPlayingVinyl ? 'true' : 'false'}
                className="cd-disc optical-cd relative h-full w-full rounded-full"
              >
                {/* Micro concentric data track grooves */}
                <div aria-hidden="true" className="optical-cd-grooves pointer-events-none absolute inset-[5px] rounded-full" />
                {/* Subtle dark smoked outer rim */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/14" />
                {/* Subtle dark satin label band */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-[35%] rounded-full border border-white/16 bg-gradient-to-br from-[#231F23]/90 via-[#121013]/95 to-[#09080A]" />
              </div>

              {/* Stationary subtle warm overhead specular sheen */}
              <div
                aria-hidden="true"
                className="optical-cd-sheen pointer-events-none absolute inset-0 rounded-full"
              />

              {/* Smoked dark inner clamp ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/22 bg-[#0D0B0E]/85 shadow-[inset_0_1px_5px_rgba(0,0,0,0.9)]"
              />
              {/* True center spindle hole & brushed graphite post */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#060507] ring-1 ring-[#D4C3B4]/30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.98)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#E2D6CA] via-[#8F8379] to-[#3B3430]"
              />
            </div>

            {/* Photorealistic SVG S-shaped turntable tonearm + counterweight + gimbal base + rest cradle */}
            <svg
              viewBox="0 0 220 176"
              aria-hidden="true"
              className="pointer-events-none relative z-20 h-full w-full overflow-visible drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
            >
              <defs>
                <linearGradient id="armChrome" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8F857D" />
                  <stop offset="35%" stopColor="#F4ECE4" />
                  <stop offset="68%" stopColor="#C9BEB3" />
                  <stop offset="100%" stopColor="#6D635B" />
                </linearGradient>
                <linearGradient id="brassCollar" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E6C39E" />
                  <stop offset="50%" stopColor="#A97952" />
                  <stop offset="100%" stopColor="#5D3E29" />
                </linearGradient>
                <radialGradient id="gimbalCap" cx="38%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#F8F1E7" />
                  <stop offset="55%" stopColor="#8E8177" />
                  <stop offset="100%" stopColor="#2A2220" />
                </radialGradient>
              </defs>

              {/* Tonearm rest cradle centered EXACTLY on the straight wrist of the resting arm (180.8, 113.2) */}
              <g transform="translate(180.8 113.2) rotate(20.56)">
                <circle cx="0" cy="0" r="6.2" fill="#1C1718" stroke="rgba(198,176,154,0.55)" strokeWidth="1" />
                <path
                  d="M -4.2 -3.4 L -4.2 2.2 C -4.2 4.6, 4.2 4.6, 4.2 2.2 L 4.2 -3.4"
                  fill="none"
                  stroke="#E8D8C8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>

              <circle cx="184" cy="38" r="20" fill="#181315" stroke="rgba(232,210,190,0.28)" strokeWidth="1.2" />
              <circle cx="184" cy="38" r="15" fill="#2C2324" stroke="url(#brassCollar)" strokeWidth="2.2" />

              <g className="tonearm-assembly" data-playing={isPlayingVinyl ? 'true' : 'false'}>
                <rect x="176" y="13" width="16" height="14" rx="2.5" fill="url(#armChrome)" stroke="#231D1C" strokeWidth="0.9" />
                <line x1="176.5" y1="17" x2="191.5" y2="17" stroke="#5E524B" strokeWidth="1" opacity="0.7" />
                <line x1="176.5" y1="20" x2="191.5" y2="20" stroke="#5E524B" strokeWidth="1" opacity="0.7" />
                <line x1="176.5" y1="23" x2="191.5" y2="23" stroke="#5E524B" strokeWidth="1" opacity="0.7" />

                {/* S-curve ending in a straight wrist from (182.6, 108.4) to (179, 118) matching angle 20.56deg */}
                <path
                  d="M 184 26 L 184 48 C 184 68, 195 79, 188 94 C 185.6 99.6, 184 104.2, 182.6 108.4 L 179 118"
                  fill="none"
                  stroke="#1C1616"
                  strokeWidth="6.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 184 26 L 184 48 C 184 68, 195 79, 188 94 C 185.6 99.6, 184 104.2, 182.6 108.4 L 179 118"
                  fill="none"
                  stroke="url(#armChrome)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 183 32 L 183 48 C 183 68, 193.6 79, 186.8 94 C 184.6 99.2, 183 103.8, 181.6 108 L 178 117.4"
                  fill="none"
                  stroke="#FFF9F2"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  opacity="0.72"
                />

                {/* Coaxial headshell flush with arm tip at (179, 118) rotated exactly 20.56deg */}
                <g transform="translate(179 118) rotate(20.56)">
                  <rect x="-4.5" y="1" width="9" height="14.5" rx="1.6" fill="#231B1C" stroke="#D7C7B8" strokeWidth="0.9" />
                  <path d="M 4.5 7.5 L 11 9.5" fill="none" stroke="#E8DDD0" strokeWidth="1.6" strokeLinecap="round" />
                  <rect x="-3.1" y="-1.8" width="6.2" height="3.2" rx="0.8" fill="url(#brassCollar)" />
                  <polygon points="-2.5,14.5 2.5,14.5 0,19" fill="#C4413A" stroke="#F8DFCF" strokeWidth="0.6" />
                </g>

                <circle cx="184" cy="38" r="8.5" fill="url(#gimbalCap)" stroke="#231B1C" strokeWidth="1" />
                <circle cx="184" cy="38" r="3" fill="#6C1D2B" stroke="#F3E5D4" strokeWidth="0.8" />
                <circle cx="176" cy="38" r="1.2" fill="#E6D5C3" />
                <circle cx="192" cy="38" r="1.2" fill="#E6D5C3" />
              </g>
            </svg>
          </div>
        </div>

        {/* Refined control apron: proper track title & subtitle + single tactile walnut push button */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#E8D2C0]/14 pt-3.5">
          <div className="min-w-0">
            <h2 className="font-velista truncate text-[1.45rem] font-normal leading-[1.06] tracking-[0.015em] text-[#FAF2E8] sm:text-[1.58rem]">
              {tile.title}
            </h2>
            {tile.handle && (
              <p className="mt-1 truncate text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#CBA98E]/80">
                {tile.handle}
              </p>
            )}
          </div>

          <button
            type="button"
            aria-pressed={isPlayingVinyl}
            data-active={isPlayingVinyl ? 'true' : 'false'}
            onClick={onToggleVinyl}
            aria-label={isPlayingVinyl ? `Stop ${tile.title}` : `Play ${tile.title}`}
            className="wood-button shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            <span aria-hidden="true" className="wood-button-cap" />
          </button>
        </div>
      </article>
    );
  }

  if (tile.kind === 'polaroid') {
    return (
      <button
        type="button"
        onClick={() => onInspectTile(tile)}
        className={`bento-card animate-bento-in glass-smoke group relative flex min-h-[272px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-2.5 pb-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-[296px] sm:rounded-[24px] sm:p-3 sm:pb-4 ${spanClasses}`}
        style={delayStyle}
      >
        <div
          aria-hidden="true"
          className="absolute -top-2 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rotate-[2deg] rounded-[2px] border border-[var(--color-cream)]/22 bg-[var(--color-cream)]/24 shadow-sm"
        />
        {CARD_SPARKS.map((spark) => (
          <span
            key={`${tile.id}-${spark.left}`}
            aria-hidden="true"
            className="card-spark z-10"
            style={{
              left: spark.left,
              bottom: spark.bottom,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              ['--drift-x' as string]: spark.drift,
              ['--dur' as string]: spark.dur,
              ['--delay' as string]: spark.delay,
            }}
          />
        ))}
        <div className="w-full flex-1 overflow-hidden rounded-[16px] bg-[#191518]/60 ring-1 ring-[var(--color-cream)]/10">
          {!primaryBroken && tile.image ? (
            <img
              src={tile.image}
              alt="Dark winged devil figure conducting an unseen orchestra"
              referrerPolicy="no-referrer"
              onError={() => setPrimaryBroken(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full min-h-[200px] items-center justify-center font-venice text-[var(--color-ashes)]">
              35mm
            </div>
          )}
        </div>

        <div className="px-1 pt-2.5 sm:pt-3">
          <div className="flex items-start justify-between gap-1.5 sm:items-center sm:gap-2">
            <h2 className="font-venice text-[1.1rem] font-normal leading-[1.15] text-[var(--color-cream)] sm:text-[1.28rem] sm:leading-tight">
              {tile.title}
            </h2>
            {tile.audioUrl && (
              <span
                aria-label="Audio available"
                className="mt-0.5 inline-flex h-6 shrink-0 items-center gap-1 rounded-full border border-[var(--color-amber)]/55 bg-[#1A1013]/85 px-2 text-[#F5D2B5] shadow-[0_0_12px_rgba(199,139,94,0.35)] sm:mt-0"
              >
                <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="eq-bar h-full w-[2px] rounded-full bg-[#F5D2B5]" />
                  <span className="eq-bar eq-bar-2 h-full w-[2px] rounded-full bg-[#C78B5E]" />
                  <span className="eq-bar eq-bar-3 h-full w-[2px] rounded-full bg-[#F5D2B5]" />
                </span>
                <Volume2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              </span>
            )}
          </div>
          <p className="font-mono-meta mt-0.5 text-[10px] leading-snug text-[var(--color-ashes)] sm:text-[11px]">
            {tile.caption}
          </p>
        </div>
      </button>
    );
  }

  if (tile.kind === 'monologue') {
    const isTall = tile.id === 'solitude-crowd';
    return (
      <button
        type="button"
        onClick={() => onInspectTile(tile)}
        className={`bento-card animate-bento-in glass-smoke group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:rounded-[24px] sm:p-4 ${
          isTall ? 'min-h-[272px] sm:min-h-[296px] md:min-h-[326px]' : 'min-h-[156px]'
        } ${spanClasses}`}
        style={delayStyle}
      >
        {!primaryBroken && tile.image ? (
          <img
            src={tile.image}
            alt={tile.title}
            referrerPolicy="no-referrer"
            onError={() => setPrimaryBroken(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
              tile.objectPosition === 'top' ? 'object-top' : 'object-center'
            }`}
          />
        ) : (
          <div className="absolute inset-0 bg-[#181214]" />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0609]/95 via-[#10080C]/58 to-[#120A0D]/14"
        />

        {CARD_SPARKS.map((spark) => (
          <span
            key={`${tile.id}-${spark.left}`}
            aria-hidden="true"
            className="card-spark z-[5]"
            style={{
              left: spark.left,
              bottom: spark.bottom,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              ['--drift-x' as string]: spark.drift,
              ['--dur' as string]: spark.dur,
              ['--delay' as string]: spark.delay,
            }}
          />
        ))}

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[var(--color-cream)]/78">
            {isTall ? '01' : '02'}
          </span>
          <span
            aria-label="Audio available"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-amber)]/55 bg-[#1A1013]/85 px-2.5 text-[#F5D2B5] shadow-[0_0_14px_rgba(199,139,94,0.35)] transition-transform duration-200 group-hover:scale-105"
          >
            <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
              <span className="eq-bar h-full w-[2px] rounded-full bg-[#F5D2B5]" />
              <span className="eq-bar eq-bar-2 h-full w-[2px] rounded-full bg-[#C78B5E]" />
              <span className="eq-bar eq-bar-3 h-full w-[2px] rounded-full bg-[#F5D2B5]" />
            </span>
            <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </span>
        </div>

        <div className="relative z-10 space-y-0.5">
          <h2 className="font-venice text-[1.08rem] font-normal leading-[1.15] text-[var(--color-cream)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-[1.28rem] sm:leading-tight">
            {tile.title}
          </h2>
          <p className="font-mono-meta text-[9.5px] tracking-[0.1em] text-[#F0D5CA]/92 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] sm:text-[10px]">
            Voice monologue
          </p>
        </div>
      </button>
    );
  }

  if (tile.kind === 'note') {
    return (
      <button
        type="button"
        onClick={() => onInspectTile(tile)}
        className={`bento-card animate-bento-in glass-linen group relative flex min-h-[146px] cursor-pointer flex-col justify-between rounded-[22px] p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-[154px] sm:rounded-[24px] sm:p-5 ${spanClasses}`}
        style={delayStyle}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#5E1A26] sm:text-xs">{tile.title}</span>
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[#6C1D2B] shadow-inner sm:h-2.5 sm:w-2.5"
          />
        </div>
        <p className="font-italiana text-[1.02rem] font-semibold leading-[1.34] text-[#0E0709] sm:text-[1.18rem] sm:leading-[1.28]">
          “{tile.subtitle}”
        </p>
      </button>
    );
  }

  if (tile.kind === 'x' || tile.kind === 'github' || tile.kind === 'pinterest') {
    const surfaceClass =
      tile.kind === 'github'
        ? 'glass-juniper text-[var(--color-cream)]'
        : tile.kind === 'pinterest'
        ? 'glass-wine text-[var(--color-cream)]'
        : 'glass-smoke text-[var(--color-cream)]';

    const iconWrapClass =
      tile.kind === 'pinterest'
        ? 'border border-[#F5D2CE]/20 bg-[var(--color-cream)]/12 text-[var(--color-cream)]'
        : tile.kind === 'github'
        ? 'border border-[#D4E6E6]/20 bg-[#D4E6E6]/10 text-[var(--color-cream)]'
        : 'border border-[var(--color-cream)]/16 bg-[var(--color-cream)]/10 text-[var(--color-cream)]';

    const mutedClass =
      tile.kind === 'pinterest'
        ? 'text-[#E7CFC9]'
        : tile.kind === 'github'
        ? 'text-[#CADADA]'
        : 'text-[var(--color-ashes)]';

    return (
      <a
        href={tile.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`bento-card animate-bento-in group flex min-h-[146px] flex-col justify-between rounded-[22px] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-[154px] sm:rounded-[24px] sm:p-5 ${surfaceClass} ${spanClasses}`}
        style={delayStyle}
      >
        <div className="flex items-start justify-between">
          <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${iconWrapClass}`}>
            {tile.kind === 'x' && <XMark className="h-[17px] w-[17px]" />}
            {tile.kind === 'github' && <GitHubMark className="h-[19px] w-[19px]" />}
            {tile.kind === 'pinterest' && <PinterestMark className="h-[19px] w-[19px]" />}
          </span>
          <ArrowUpRight
            className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${mutedClass}`}
            aria-hidden="true"
          />
        </div>

        <div className="space-y-0.5">
          <h2 className="font-italiana text-[1.48rem] font-normal leading-tight text-[var(--color-cream)]">
            {tile.title}
          </h2>
          <p className={`text-xs ${mutedClass}`}>
            {tile.subtitle}
          </p>
        </div>
      </a>
    );
  }

  if (tile.kind === 'email') {
    return (
      <article
        className={`bento-card animate-bento-in glass-smoke group flex min-h-[154px] flex-col justify-between rounded-[24px] p-5 sm:p-6 ${spanClasses}`}
        style={delayStyle}
      >
        <div className="flex items-start justify-between gap-4">
          <a
            href={tile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Write email to ${tile.handle} in Gmail`}
            className="group/gmail min-w-0 flex-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55"
          >
            <span className="inline-flex items-center gap-1.5 font-elsie text-[1.7rem] font-normal leading-tight text-[var(--color-cream)] underline-offset-4 group-hover/gmail:underline">
              {tile.title}
              <ArrowUpRight className="h-4 w-4 text-[var(--color-ashes)] transition-transform duration-200 group-hover/gmail:translate-x-0.5 group-hover/gmail:-translate-y-0.5 group-hover/gmail:text-[var(--color-cream)]" aria-hidden="true" />
            </span>
            <p className="font-mono-meta mt-0.5 truncate text-xs text-[var(--color-ashes)]">
              {tile.handle}
            </p>
          </a>

          <PostageStampAccent className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:rotate-[5deg]" />
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:flex-nowrap">
          <a
            href={tile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 text-[13px] text-[#DED7CE] underline-offset-4 hover:text-[var(--color-cream)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55"
          >
            {tile.subtitle}
          </a>
          <button
            type="button"
            onClick={() => onCopyText(tile.id, tile.copyValue ?? '', 'Email copied')}
            className="glass-pill inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--color-cream)] transition-colors duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tile.copyLabel}</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  }

  if (tile.kind === 'coffee') {
    return (
      <a
        href={tile.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`bento-card animate-bento-in glass-smoke group flex min-h-[146px] flex-col justify-between rounded-[22px] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-[154px] sm:rounded-[24px] sm:p-5 ${spanClasses}`}
        style={delayStyle}
      >
        <div className="flex items-start justify-between gap-2">
          <WarmCoffeeIllustration className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
          <ArrowUpRight
            className="h-4 w-4 text-[var(--color-ashes)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-cream)]"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-0.5">
          <h2 className="font-italiana text-[1.45rem] font-normal leading-tight text-[var(--color-cream)]">
            {tile.title}
          </h2>
          <p className="text-xs leading-snug text-[var(--color-ashes)]">
            {tile.subtitle}
          </p>
        </div>
      </a>
    );
  }

  // Journal / Creative desk — minimal editorial hairline index
  const deskEntries = tile.entries ?? [];
  const isWideDesk = activeCategory === 'vibe';

  return (
    <article
      className={`bento-card animate-bento-in glass-smoke group relative flex min-h-[154px] flex-col justify-between overflow-hidden rounded-[24px] p-4 sm:rounded-[26px] sm:p-5 ${spanClasses}`}
      style={delayStyle}
    >
      {/* Subtle top amber candlelight hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber)]/45 to-transparent"
      />

      {isWideDesk ? (
        <>
          {/* Wide view header */}
          <div className="relative z-10 flex items-baseline justify-between gap-3 pb-3">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2 className="font-elsie text-[1.52rem] font-normal leading-none tracking-tight text-[var(--color-cream)] sm:text-[1.64rem]">
                {tile.title}
              </h2>
              <span className="font-mono-meta text-[10px] tracking-[0.12em] text-[var(--color-ashes)]/68">
                Reverend Insanity · {deskEntries.length} voices
              </span>
            </div>

            <button
              type="button"
              onClick={() => onInspectTile(tile, deskEntries[0]?.id)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-[11.5px] font-medium text-[#E5C6AE] transition-colors duration-150 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:rounded"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Minimal 5-column horizontal hairline index (no nested card boxes) */}
          <div className="relative z-10 grid grid-cols-1 divide-y divide-[var(--color-cream)]/[0.09] border-t border-[var(--color-cream)]/[0.12] md:grid-cols-5 md:divide-x md:divide-y-0">
            {deskEntries.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onInspectTile(tile, entry.id)}
                className={`group/row flex min-h-[44px] min-w-0 cursor-pointer flex-col justify-start gap-2 py-2.5 text-left transition-colors duration-150 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/70 focus-visible:rounded md:min-h-[82px] md:py-3.5 md:pb-1 ${
                  idx === 0 ? 'md:pr-4' : idx === deskEntries.length - 1 ? 'md:pl-4' : 'md:px-4'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono-meta text-[10px] tracking-[0.08em] text-[#E5C6AE]/75 transition-colors duration-150 group-hover/row:text-[#F4CEAB]">
                    {entry.index}
                  </span>
                  <ArrowUpRight
                    className="h-3 w-3 shrink-0 text-[var(--color-ashes)]/45 transition-all duration-150 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-[#E5C6AE]"
                    aria-hidden="true"
                  />
                </div>
                <span className="text-[12.5px] font-medium leading-snug text-[#EFE6DB] transition-colors duration-150 group-hover/row:text-[var(--color-cream)]">
                  {entry.label}
                </span>
                <span className="hidden w-full truncate text-[11px] italic text-[var(--color-ashes)]/62 transition-colors duration-150 group-hover/row:text-[var(--color-ashes)]/86 md:block">
                  “{entry.paragraphs[0]}”
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        /* Compact 2x1 layout: quiet title anchor on the left + minimal hairline list on the right (stacked cleanly on mobile) */
        <div className="relative z-10 flex h-full flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3.5">
          <div className="flex shrink-0 items-baseline justify-between gap-3 sm:w-[98px] sm:flex-col sm:justify-between sm:py-0.5">
            <div>
              <h2 className="font-elsie text-[1.44rem] font-normal leading-[1.02] tracking-tight text-[var(--color-cream)]">
                {tile.title}
              </h2>
              <p className="font-mono-meta mt-1.5 text-[9.5px] tracking-[0.08em] text-[var(--color-ashes)]/65">
                {deskEntries.length} voices · RI
              </p>
            </div>

            <button
              type="button"
              onClick={() => onInspectTile(tile, deskEntries[0]?.id)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-[11px] font-medium text-[#E5C6AE]/90 transition-colors duration-150 hover:text-[var(--color-cream)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 focus-visible:rounded"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          <ul
            aria-label="Creative desk passages"
            className="min-w-0 flex-1 divide-y divide-[var(--color-cream)]/[0.08] border-t border-[var(--color-cream)]/[0.1] sm:border-l sm:border-t-0 sm:pl-3.5"
          >
            {deskEntries.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => onInspectTile(tile, entry.id)}
                  className="group/row flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-1.5 py-1.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/70 focus-visible:rounded sm:min-h-[26px] sm:py-[4px]"
                >
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="font-mono-meta w-4 shrink-0 text-[9.5px] tracking-[0.04em] text-[#E5C6AE]/70 transition-colors duration-150 group-hover/row:text-[#F4CEAB]">
                      {entry.index}
                    </span>
                    <span className="truncate text-[12.5px] font-medium leading-tight text-[#EAE0D5] transition-colors duration-150 group-hover/row:text-[var(--color-cream)] sm:text-[11.5px]">
                      {entry.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-3 w-3 shrink-0 text-[var(--color-ashes)]/42 transition-all duration-150 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-[#E5C6AE]"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
});
