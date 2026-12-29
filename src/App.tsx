import { useEffect, useMemo, useRef, useState } from 'react';
import velvetBackdrop from './assets/images/withered_velvet_backdrop_1798470282691.jpg';
import {
  BENTO_TILES,
  FILTER_OPTIONS,
  PROFILE,
  type BentoTile,
  type TileCategory,
} from './data/profile';
import { filterTiles } from './utils/links';
import { TopBar } from './components/TopBar';
import { ProfileSidebar } from './components/ProfileSidebar';
import { BentoGrid } from './components/BentoGrid';
import { Footer } from './components/Footer';
import { MediaLightbox } from './components/MediaLightbox';
import { AmbientEmbers } from './components/AmbientEmbers';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<TileCategory>('all');
  const [backdropLoaded, setBackdropLoaded] = useState(false);
  const [isPlayingVinyl, setIsPlayingVinyl] = useState(false);
  const [inspectedTile, setInspectedTile] = useState<BentoTile | null>(null);
  const [inspectedEntryId, setInspectedEntryId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const vinylTile = useMemo(
    () => BENTO_TILES.find((tile) => tile.kind === 'vinyl'),
    [],
  );

  const visibleTiles = useMemo(
    () => filterTiles(BENTO_TILES, activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.9;
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const showToast = (message: string, idToMark?: string) => {
    setToastMessage(message);
    if (idToMark) setCopiedId(idToMark);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      setCopiedId(null);
    }, 2200);
  };

  const handleCopyText = async (id: string, value: string, label: string) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // Ignore clipboard permissions errors gracefully
      }
    }
    showToast(label, id);
  };

  const handleToggleVinyl = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0.9;
      audio.muted = false;
      if (audio.readyState === 0) {
        audio.load();
      }
      audio.play().catch(() => {
        setIsPlayingVinyl(false);
        showToast('Tap play again to enable audio');
      });
    } else {
      audio.pause();
    }
  };

  return (
    <div id="top" className="relative min-h-screen isolate">
      {/* Persistent audio element with preload="metadata" for fast initial page load */}
      <audio
        ref={audioRef}
        src={vinylTile?.audioUrl}
        preload="metadata"
        loop
        onPlay={() => setIsPlayingVinyl(true)}
        onPause={() => setIsPlayingVinyl(false)}
        onError={() => {
          setIsPlayingVinyl(false);
          showToast('Unable to load track');
        }}
      />

      {/* Static pre-blurred background image — locked to 100lvh so mobile URL bar scroll never leaves a black gap */}
      <div
        aria-hidden="true"
        className="backdrop-stage pointer-events-none fixed left-0 top-0 -z-20 h-[100lvh] min-h-screen w-screen overflow-hidden bg-[#0C090A]"
      >
        <img
          src={velvetBackdrop}
          alt=""
          loading="eager"
          fetchPriority="high"
          onLoad={() => setBackdropLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ease-out ${
            backdropLoaded ? 'opacity-90' : 'opacity-0'
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(22, 12, 15, 0.56) 0%, rgba(20, 12, 15, 0.28) 46%, rgba(18, 10, 14, 0.44) 100%)',
          }}
        />
      </div>

      {/* Featherweight ambient embers & dust motes across the viewport */}
      <AmbientEmbers />

      <TopBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <main className="mx-auto flex w-full max-w-[1220px] flex-col gap-5 px-4 pb-2 pt-5 md:gap-6 md:px-8 md:pb-4 md:pt-12 lg:flex-row lg:items-start lg:gap-14">
        <ProfileSidebar profile={PROFILE} />

        <div className="min-w-0 flex-1">
          {/* Mobile sticky frosted capsule filter dock */}
          <div className="sticky top-3 z-30 mb-4 flex justify-center md:hidden">
            <div className="nav-dock relative w-full max-w-[360px] rounded-full p-1 backdrop-blur-2xl backdrop-saturate-150">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber)]/55 to-transparent"
              />
              <div
                role="group"
                aria-label="Filter links"
                className="relative grid grid-cols-4 items-center"
              >
                <span
                  aria-hidden="true"
                  className="nav-dock-pill pointer-events-none absolute bottom-0 left-0 top-0 w-1/4 rounded-full"
                  style={{
                    transform: `translate3d(${Math.max(0, FILTER_OPTIONS.findIndex((o) => o.id === activeCategory)) * 100}%, 0, 0)`,
                  }}
                />
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(option.id)}
                      className={`font-dreaming relative z-10 inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-full text-[13.5px] font-normal tracking-[0.03em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/75 ${
                        isActive
                          ? 'text-[var(--color-cream)]'
                          : 'text-[var(--color-ashes)]/76'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[#E5B88E] shadow-[0_0_5px_rgba(229,184,142,0.85)]"
                        />
                      )}
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <BentoGrid
            tiles={visibleTiles}
            activeCategory={activeCategory}
            activeKey={activeCategory}
            isPlayingVinyl={isPlayingVinyl}
            onToggleVinyl={handleToggleVinyl}
            copiedId={copiedId}
            onCopyText={handleCopyText}
            onInspectTile={(tile, entryId) => {
              setInspectedTile(tile);
              setInspectedEntryId(entryId ?? null);
            }}
          />
        </div>
      </main>

      <Footer profile={PROFILE} tiles={BENTO_TILES} />

      <MediaLightbox
        tile={inspectedTile}
        initialEntryId={inspectedEntryId}
        onClose={() => {
          setInspectedTile(null);
          setInspectedEntryId(null);
        }}
        onPauseRadio={() => audioRef.current?.pause()}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in glass-wine fixed bottom-6 left-1/2 z-50 rounded-full px-5 py-2.5 text-xs font-semibold text-[var(--color-cream)]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
