interface IconProps {
  className?: string;
}

export function YouTubeMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.56V8.44L15.82 12 9.6 15.56Z" />
    </svg>
  );
}

export function InstagramMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DiscordMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.93-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.62 1.26a18.3 18.3 0 0 0-5.38 0 12.6 12.6 0 0 0-.63-1.26.08.08 0 0 0-.08-.04c-1.7.29-3.36.8-4.93 1.52a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6.02-3.03.08.08 0 0 0 .03-.06c.5-5.17-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
    </svg>
  );
}

export function XMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

export function GitHubMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.95-2.64.49-3.32-.64-3.53-1.23-.12-.3-.63-1.23-1.08-1.48-.37-.2-.89-.69-.01-.7.82-.01 1.41.76 1.61 1.07.94 1.58 2.44 1.13 3.04.86.09-.68.37-1.13.66-1.39-2.34-.26-4.79-1.17-4.79-5.19 0-1.14.41-2.09 1.08-2.82-.11-.26-.47-1.34.1-2.78 0 0 .88-.28 2.89 1.08a9.9 9.9 0 0 1 2.63-.36c.89 0 1.79.12 2.63.36 2-1.37 2.88-1.08 2.88-1.08.58 1.44.22 2.52.11 2.78.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.93-4.8 5.19.38.33.71.96.71 1.94 0 1.41-.01 2.54-.01 2.89 0 .28.19.61.72.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
    </svg>
  );
}

export function PinterestMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.02 2C6.49 2 2 6.48 2 12.01c0 4.24 2.64 7.86 6.37 9.31-.09-.79-.17-2.01.04-2.87.18-.78 1.18-4.99 1.18-4.99s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.15-1.88 3.15-4.58 0-2.4-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.34 0 .86.33 1.78.75 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.11 6.67-6.11 3.5 0 6.23 2.5 6.23 5.83 0 3.48-2.19 6.28-5.24 6.28-1.02 0-1.99-.53-2.32-1.16l-.63 2.4c-.23.88-.85 1.98-1.26 2.65.95.29 1.95.45 2.99.45 5.53 0 10.02-4.48 10.02-10.01C22.04 6.48 17.55 2 12.02 2Z" />
    </svg>
  );
}

export function WarmCoffeeIllustration({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 18c0-3 2.5-3.5 2.5-6.5M31 16c0-3 2.5-3.5 2.5-6.5M40 18c0-3 2.5-3.5 2.5-6.5"
        stroke="#E4CBB6"
        strokeOpacity="0.82"
        strokeWidth="2"
        strokeLinecap="round"
        className="steam-line"
      />
      <path
        d="M15 26h28v16c0 6.63-5.37 12-12 12h-4c-6.63 0-12-5.37-12-12V26Z"
        fill="#F8F1E7"
        fillOpacity="0.1"
        stroke="#F8F1E7"
        strokeOpacity="0.88"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M43 30h4.5a5.5 5.5 0 0 1 0 11H43"
        stroke="#F8F1E7"
        strokeOpacity="0.88"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M19 31h20v4c0 1.66-1.34 3-3 3H22c-1.66 0-3-1.34-3-3v-4Z"
        fill="#C78B5E"
        fillOpacity="0.72"
      />
      <ellipse cx="29" cy="56" rx="19" ry="2.6" fill="#0B070B" fillOpacity="0.32" />
    </svg>
  );
}

export function PostageStampAccent({ className = 'h-11 w-11' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="4"
        fill="#F8F1E7"
        fillOpacity="0.06"
        stroke="#F8F1E7"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
      />
      <rect x="8" y="8" width="32" height="32" rx="2" fill="#6C1D2B" fillOpacity="0.58" />
      <circle cx="24" cy="20" r="5.5" fill="#F8F1E7" fillOpacity="0.88" />
      <path d="M12 34c4-5 8-7 12-7s8 2 12 7" stroke="#E4CBB6" strokeOpacity="0.82" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
