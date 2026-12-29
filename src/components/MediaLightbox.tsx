import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, X } from 'lucide-react';
import type { BentoTile } from '../data/profile';

interface MediaLightboxProps {
  tile: BentoTile | null;
  initialEntryId?: string | null;
  onClose: () => void;
  onPauseRadio?: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function MediaLightbox({
  tile,
  initialEntryId,
  onClose,
  onPauseRadio,
}: MediaLightboxProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number>(0);
  const touchStartTimeRef = useRef<number>(0);
  const dragYRef = useRef<number>(0);
  const isDragEngagedRef = useRef<boolean>(false);
  const closeTimerRef = useRef<number | null>(null);

  const closeWithAnimation = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setIsDragging(false);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setIsClosing(false);
      setDragY(0);
      dragYRef.current = 0;
      onClose();
    }, 220);
  }, [isClosing, onClose]);

  const entries = tile?.entries ?? [];
  const isArchive = entries.length > 0;

  useEffect(() => {
    setImgFailed(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(false);
    setDragY(0);
    dragYRef.current = 0;
    setIsDragging(false);
    setIsClosing(false);

    if (tile?.entries && tile.entries.length > 0) {
      const matched = initialEntryId
        ? tile.entries.find((item) => item.id === initialEntryId)
        : undefined;
      setSelectedEntryId(matched?.id ?? tile.entries[0].id);
    } else {
      setSelectedEntryId(null);
    }
  }, [tile?.id, initialEntryId]);

  useEffect(() => {
    if (!tile) return;
    const audio = audioRef.current;
    if (!audio) return;
    // Autoplay audio when opening a quote/monologue or switching Creative Desk passages
    const timer = window.setTimeout(() => {
      onPauseRadio?.();
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }, 60);
    return () => {
      window.clearTimeout(timer);
    };
  }, [tile?.id, selectedEntryId]);

  useEffect(() => {
    if (!tile) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeWithAnimation();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [tile, closeWithAnimation]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet || !tile) return;

    const canStartDrag = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return false;
      // Never hijack taps on buttons, links, sliders, or horizontal tab scrollers
      if (target.closest('button, a, input, [role="slider"], .no-scrollbar')) {
        return false;
      }
      const sheetRect = sheet.getBoundingClientRect();
      const touchY = e.touches[0].clientY;
      const inTopHandleZone = touchY - sheetRect.top <= 76;
      if (inTopHandleZone) return true;

      // Outside top handle zone: only drag if NOT inside a scrollable region
      let node: HTMLElement | null = target;
      while (node && node !== sheet) {
        const style = window.getComputedStyle(node);
        if (
          (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
          node.scrollHeight > node.clientHeight + 2
        ) {
          return false;
        }
        node = node.parentElement;
      }
      return true;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || !canStartDrag(e)) {
        touchStartYRef.current = null;
        isDragEngagedRef.current = false;
        return;
      }
      touchStartYRef.current = e.touches[0].clientY;
      touchStartXRef.current = e.touches[0].clientX;
      touchStartTimeRef.current = performance.now();
      dragYRef.current = 0;
      isDragEngagedRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.touches.length !== 1) return;
      const deltaY = e.touches[0].clientY - touchStartYRef.current;
      const deltaX = Math.abs(e.touches[0].clientX - touchStartXRef.current);

      if (!isDragEngagedRef.current) {
        // Cancel if user is swiping horizontally or upward
        if (deltaX > 10 || deltaY < -8) {
          touchStartYRef.current = null;
          return;
        }
        // Require a clear 14px downward pull before engaging sheet drag
        if (deltaY > 14) {
          isDragEngagedRef.current = true;
          setIsDragging(true);
        } else {
          return;
        }
      }

      if (deltaY > 0) {
        e.preventDefault();
        dragYRef.current = deltaY;
        setDragY(deltaY);
      }
    };

    const onTouchEnd = () => {
      if (touchStartYRef.current === null) return;
      const wasEngaged = isDragEngagedRef.current;
      const finalDrag = dragYRef.current;
      const elapsed = Math.max(1, performance.now() - touchStartTimeRef.current);
      const velocity = finalDrag / elapsed;
      touchStartYRef.current = null;
      isDragEngagedRef.current = false;
      setIsDragging(false);

      if (!wasEngaged) return;

      if (finalDrag > 65 || (finalDrag > 24 && velocity > 0.38)) {
        closeWithAnimation();
      } else {
        dragYRef.current = 0;
        setDragY(0);
      }
    };

    sheet.addEventListener('touchstart', onTouchStart, { passive: true });
    sheet.addEventListener('touchmove', onTouchMove, { passive: false });
    sheet.addEventListener('touchend', onTouchEnd, { passive: true });
    sheet.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      sheet.removeEventListener('touchstart', onTouchStart);
      sheet.removeEventListener('touchmove', onTouchMove);
      sheet.removeEventListener('touchend', onTouchEnd);
      sheet.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [tile, closeWithAnimation]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [tile?.id, selectedEntryId]);

  if (!tile) return null;

  const activeEntryIndex = isArchive
    ? Math.max(0, entries.findIndex((entry) => entry.id === selectedEntryId))
    : 0;
  const activeEntry = isArchive ? entries[activeEntryIndex] : null;

  const activeAudioUrl = activeEntry?.audioUrl ?? tile.audioUrl;
  const isMonologue = Boolean(tile.audioUrl);
  const hasImage = Boolean(!isArchive && tile.image && !imgFailed);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleSelectEntry = (entryId: string) => {
    if (entryId === activeEntry?.id) return;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(false);
    setSelectedEntryId(entryId);
  };

  const handleStepEntry = (delta: number) => {
    if (!isArchive) return;
    const nextIdx = (activeEntryIndex + delta + entries.length) % entries.length;
    handleSelectEntry(entries[nextIdx].id);
  };

  const handleToggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      onPauseRadio?.();
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const nextTime = Number(event.target.value);
    if (!audio || !Number.isFinite(nextTime)) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={closeWithAnimation}
      style={{
        opacity: isClosing
          ? 0
          : dragY > 0
          ? Math.max(0.25, 1 - dragY / 360)
          : 1,
        transition: isDragging ? 'none' : 'opacity 220ms ease',
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#12080C]/52 p-0 backdrop-blur-[6px] sm:items-center sm:p-6"
    >
      <div
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: isClosing
            ? 'translate3d(0, 100%, 0)'
            : dragY > 0
            ? `translate3d(0, ${dragY}px, 0)`
            : undefined,
          transition: isDragging
            ? 'none'
            : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          animation: isDragging || dragY > 0 || isClosing ? 'none' : undefined,
        }}
        className={`animate-sheet-in glass-modal overscroll-contain relative flex max-h-[91dvh] w-full flex-col overflow-hidden rounded-t-[28px] rounded-b-none border-b-0 sm:max-h-[88vh] sm:rounded-[28px] sm:border-b ${
          isArchive
            ? 'max-w-[920px]'
            : hasImage
            ? 'max-w-[880px]'
            : 'max-w-[560px]'
        }`}
      >
        {/* Subtle mobile bottom-sheet grab handle */}
        <div aria-hidden="true" className="pointer-events-none flex justify-center pt-2.5 pb-1 sm:hidden">
          <span className="h-1 w-10 rounded-full bg-[var(--color-cream)]/28" />
        </div>

        {/* Subtle top amber candlelight shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--color-amber)]/60 to-transparent"
        />

        <button
          type="button"
          onClick={closeWithAnimation}
          aria-label="Close preview"
          className="glass-pill absolute right-3.5 top-3.5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--color-cream)] transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 sm:right-4 sm:top-4 sm:h-9 sm:w-9"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {isArchive && activeEntry ? (
          <div className="flex min-h-0 flex-1 flex-col md:grid md:grid-cols-12">
            {/* Left chapter rail */}
            <aside className="shrink-0 border-b border-[var(--color-cream)]/12 bg-[#140A0D]/26 px-4 pb-3 pt-2 sm:p-5 sm:pb-4 md:col-span-4 md:flex md:flex-col md:justify-between md:border-b-0 md:border-r md:p-6">
              <div>
                <div className="pr-12 md:pr-0">
                  <p className="font-mono-meta truncate text-[9.5px] uppercase tracking-[0.15em] text-[#E5C6AE] sm:text-[10px]">
                    {tile.caption ?? `Reverend Insanity · ${entries.length} voices`}
                  </p>
                  <h2
                    id="lightbox-title"
                    className="font-elsie mt-0.5 text-[1.68rem] font-normal leading-[1.06] tracking-tight text-[var(--color-cream)] sm:mt-1 sm:text-[1.95rem]"
                  >
                    {tile.title}
                  </h2>
                </div>

                {/* Mobile minimal horizontal underline tabs */}
                <div className="no-scrollbar -mx-4 mt-3 flex gap-4 overflow-x-auto border-b border-[var(--color-cream)]/[0.1] px-4 sm:mt-4 md:hidden">
                  {entries.map((entry) => {
                    const isSelected = entry.id === activeEntry.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectEntry(entry.id)}
                        className={`relative inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap pb-2.5 pt-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/75 focus-visible:rounded ${
                          isSelected
                            ? 'text-[var(--color-cream)]'
                            : 'text-[var(--color-ashes)]/68 hover:text-[var(--color-cream)]'
                        }`}
                      >
                        <span className="font-mono-meta text-[10px] text-[#E5C6AE]/80">
                          {entry.index}
                        </span>
                        <span>{entry.label}</span>
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#E5C6AE]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Desktop minimal hairline index list */}
                <div className="mt-5 hidden divide-y divide-[var(--color-cream)]/[0.08] border-y border-[var(--color-cream)]/[0.1] md:block">
                  {entries.map((entry) => {
                    const isSelected = entry.id === activeEntry.id;
                    const entryPlaying = isSelected && isPlaying;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectEntry(entry.id)}
                        className={`group flex w-full cursor-pointer items-center justify-between gap-2.5 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/75 focus-visible:rounded ${
                          isSelected
                            ? 'text-[var(--color-cream)]'
                            : 'text-[var(--color-ashes)]/72 hover:text-[var(--color-cream)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-baseline gap-2.5">
                          <span
                            className={`font-mono-meta shrink-0 text-[10px] ${
                              isSelected ? 'text-[#F4CEAB]' : 'text-[#E5C6AE]/58 group-hover:text-[#E5C6AE]'
                            }`}
                          >
                            {entry.index}
                          </span>
                          <span className={`truncate text-[13px] ${isSelected ? 'font-medium' : 'font-normal'}`}>
                            {entry.label}
                          </span>
                        </div>

                        {entryPlaying ? (
                          <span className="flex h-3.5 shrink-0 items-end gap-[2px]" aria-hidden="true">
                            <span className="vu-bar h-full w-[2px] rounded-full bg-[#F4CEAB]" data-playing="true" style={{ ['--vu-dur' as string]: '0.55s', ['--vu-delay' as string]: '0s' }} />
                            <span className="vu-bar h-3/4 w-[2px] rounded-full bg-[#F4CEAB]" data-playing="true" style={{ ['--vu-dur' as string]: '0.46s', ['--vu-delay' as string]: '0.14s' }} />
                            <span className="vu-bar h-5/6 w-[2px] rounded-full bg-[#F4CEAB]" data-playing="true" style={{ ['--vu-dur' as string]: '0.62s', ['--vu-delay' as string]: '0.07s' }} />
                          </span>
                        ) : (
                          <Volume2
                            className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                              isSelected ? 'text-[#F4CEAB] opacity-100' : 'text-[#E5C6AE] opacity-0 group-hover:opacity-75'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-5 hidden font-mono-meta text-[10px] tracking-[0.08em] text-[var(--color-ashes)]/65 md:block">
                Select any passage to listen
              </p>
            </aside>

            {/* Right reading & audio stage — scrollable body with pinned Prev/Next bar on mobile */}
            <div className="flex min-h-0 flex-1 flex-col md:col-span-8">
              <div className="modal-scroll min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 pb-5 pt-4 sm:p-7 md:p-8 md:pb-5 md:pr-10">
                <div className="space-y-1 md:pr-9">
                  <p className="font-mono-meta text-[9.5px] uppercase tracking-[0.15em] text-[#E5C6AE] sm:text-[10px]">
                    {activeEntry.index} · {activeEntry.meta ?? 'Reverend Insanity'}
                  </p>
                  <h3 className="font-elsie text-[clamp(1.6rem,2.8vw,2.3rem)] font-normal leading-[1.08] tracking-tight text-[var(--color-cream)]">
                    {activeEntry.label}
                  </h3>
                </div>

                {/* Voice audio player */}
                <div className="rounded-2xl border border-[var(--color-cream)]/18 bg-[var(--color-cream)]/[0.06] p-3.5 shadow-[inset_0_1px_0_rgba(255,248,240,0.12)] sm:p-4">
                  <audio
                    key={activeEntry.id}
                    ref={audioRef}
                    src={activeAudioUrl}
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setCurrentTime(0);
                    }}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                    onError={() => setAudioError(true)}
                  />

                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={handleToggleAudio}
                      aria-pressed={isPlaying}
                      aria-label={
                        isPlaying
                          ? `Pause ${activeEntry.label} audio`
                          : `Play ${activeEntry.label} audio`
                      }
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-amber)]/50 bg-[var(--color-wine)]/80 text-[var(--color-cream)] shadow-[0_6px_16px_-6px_rgba(108,29,43,0.75)] transition-transform duration-150 hover:scale-[1.04] hover:bg-[var(--color-wine)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/75"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#E5C6AE]">
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {audioError
                            ? 'Audio unavailable'
                            : isPlaying
                            ? 'Speaking'
                            : 'Voice recording'}
                        </span>
                        <span className="font-mono-meta text-[11px] text-[var(--color-ashes)]">
                          {formatSeconds(currentTime)} / {formatSeconds(duration)}
                        </span>
                      </div>

                      <input
                        type="range"
                        min={0}
                        max={duration > 0 ? duration : 1}
                        step={0.1}
                        value={Math.min(currentTime, duration > 0 ? duration : 1)}
                        onChange={handleSeek}
                        aria-label={`Seek ${activeEntry.label} audio`}
                        style={{
                          background: `linear-gradient(to right, #c78b5e ${progressPct}%, rgba(248, 241, 231, 0.2) ${progressPct}%)`,
                        }}
                        className="monologue-range w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Exact passage quote */}
                <blockquote className="space-y-3 border-l-2 border-[var(--color-amber)]/55 pl-3.5 text-[14px] italic leading-[1.68] text-[#F5ECE1] sm:space-y-3.5 sm:pl-4 sm:text-[14.5px] sm:leading-[1.74]">
                  {activeEntry.paragraphs.map((paragraph, idx) => {
                    const isFirst = idx === 0;
                    const isLast = idx === activeEntry.paragraphs.length - 1;
                    return (
                      <p key={paragraph}>
                        {isFirst ? '“' : ''}
                        {paragraph}
                        {isLast ? '”' : ''}
                      </p>
                    );
                  })}
                </blockquote>
              </div>

              {/* Pinned Prev / Next step controls */}
              <div className="flex shrink-0 items-center justify-between border-t border-[var(--color-cream)]/12 bg-[#160B0F]/38 px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] pt-3 sm:bg-transparent sm:px-7 sm:pb-6 sm:pt-4 md:px-8 md:pr-10">
                <button
                  type="button"
                  onClick={() => handleStepEntry(-1)}
                  className="glass-pill inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--color-cream)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 sm:min-h-[34px] sm:px-3 sm:py-1"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                <span className="font-mono-meta text-[11px] text-[var(--color-ashes)]/85">
                  {activeEntryIndex + 1} / {entries.length}
                </span>

                <button
                  type="button"
                  onClick={() => handleStepEntry(1)}
                  className="glass-pill inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--color-cream)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cream)]/55 sm:min-h-[34px] sm:px-3 sm:py-1"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain md:overflow-hidden ${
              hasImage ? 'md:grid md:grid-cols-12' : ''
            }`}
          >
            {/* Full-bleed edge-to-edge artwork column — balanced compact banner on mobile */}
            {hasImage && (
              <div className="relative shrink-0 overflow-hidden bg-[#120A0D]/30 px-3 pt-1 pb-0 sm:p-3 sm:pb-0 md:col-span-5 md:p-3.5 md:pr-0">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] ring-1 ring-[var(--color-cream)]/16 sm:aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px]">
                  <img
                    src={tile.image}
                    alt={tile.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            )}

            {/* Frosted glass reading & voice player column */}
            <div
              className={`modal-scroll min-h-0 flex-1 space-y-4 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:p-7 md:overflow-y-auto ${
                hasImage ? 'md:col-span-7 md:p-8 md:pr-10' : ''
              }`}
            >
              <div className="space-y-1 pr-2 sm:pr-9">
                {tile.caption && (
                  <p className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#E5C6AE] sm:text-[11px]">
                    {tile.caption}
                  </p>
                )}
                <h2
                  id="lightbox-title"
                  className="font-elsie text-[clamp(1.7rem,3vw,2.4rem)] font-normal leading-[1.06] tracking-tight text-[var(--color-cream)]"
                >
                  {tile.title}
                </h2>
              </div>

              {tile.audioUrl && (
                <div className="rounded-2xl border border-[var(--color-cream)]/18 bg-[var(--color-cream)]/[0.06] p-3.5 shadow-[inset_0_1px_0_rgba(255,248,240,0.12)] sm:p-4">
                  <audio
                    ref={audioRef}
                    src={tile.audioUrl}
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setCurrentTime(0);
                    }}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                    onError={() => setAudioError(true)}
                  />

                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={handleToggleAudio}
                      aria-pressed={isPlaying}
                      aria-label={isPlaying ? `Pause ${tile.title} audio` : `Play ${tile.title} audio`}
                      className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-amber)]/50 bg-[var(--color-wine)]/80 text-[var(--color-cream)] shadow-[0_6px_16px_-6px_rgba(108,29,43,0.75)] transition-transform duration-150 hover:scale-[1.04] hover:bg-[var(--color-wine)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]/75"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#E5C6AE]">
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {audioError ? 'Audio unavailable' : isPlaying ? 'Speaking' : 'Voice monologue'}
                        </span>
                        <span className="font-mono-meta text-[11px] text-[var(--color-ashes)]">
                          {formatSeconds(currentTime)} / {formatSeconds(duration)}
                        </span>
                      </div>

                      <input
                        type="range"
                        min={0}
                        max={duration > 0 ? duration : 1}
                        step={0.1}
                        value={Math.min(currentTime, duration > 0 ? duration : 1)}
                        onChange={handleSeek}
                        aria-label="Seek monologue audio"
                        style={{
                          background: `linear-gradient(to right, #c78b5e ${progressPct}%, rgba(248, 241, 231, 0.2) ${progressPct}%)`,
                        }}
                        className="monologue-range w-full"
                      />
                    </div>
                  </div>
                </div>
              )}

              {!isMonologue && (
                <p className="text-[15px] leading-relaxed text-[#EFE7DE]">
                  {tile.subtitle}
                </p>
              )}

              {tile.details && tile.details.length > 0 && (
                isMonologue ? (
                  <blockquote className="space-y-3.5 border-l-2 border-[var(--color-amber)]/55 pl-4 text-[14.5px] italic leading-[1.72] text-[#F5ECE1]">
                    {tile.details.map((paragraph, idx) => {
                      const isFirst = idx === 0;
                      const isLast = idx === tile.details!.length - 1;
                      return (
                        <p key={paragraph}>
                          {isFirst ? '“' : ''}
                          {paragraph}
                          {isLast ? '”' : ''}
                        </p>
                      );
                    })}
                  </blockquote>
                ) : (
                  <ul className="mt-2 space-y-3 border-t border-[var(--color-cream)]/14 pt-4">
                    {tile.details.map((entry) => (
                      <li
                        key={entry}
                        className="text-[14px] leading-relaxed text-[#E7DDD2]"
                      >
                        {entry}
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
