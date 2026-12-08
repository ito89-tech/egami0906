// 線画アイコン（すべてオリジナル）
type P = { className?: string };

export function IconWeb({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="4" y="8" width="32" height="24" rx="1.5" />
      <path d="M4 14h32M8 11h.01M11 11h.01M14 11h.01" strokeLinecap="round" />
      <path d="M14 32v6M26 32v6M10 38h20" />
      <rect x="32" y="20" width="16" height="26" rx="2.5" fill="#fff" />
      <path d="M37.5 42.5h5" strokeLinecap="round" />
    </svg>
  );
}

export function IconApp({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="5" y="9" width="42" height="32" rx="2" />
      <path d="M5 16h42M10 12.5h.01M14 12.5h.01M18 12.5h.01" strokeLinecap="round" />
      <path d="M19 24l-5 4 5 4M33 24l5 4-5 4M28 22l-4 12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 46h16" strokeLinecap="round" />
    </svg>
  );
}

export function IconCloud({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path
        d="M15 27h23a7 7 0 0 0 0-14 10 10 0 0 0-19-2.5A7.5 7.5 0 0 0 15 27Z"
        strokeLinejoin="round"
      />
      <path d="M26 27v8M14 35h24M14 35v4M26 35v4M38 35v4" />
      <rect x="9" y="39" width="10" height="7" rx="1" />
      <rect x="21" y="39" width="10" height="7" rx="1" />
      <rect x="33" y="39" width="10" height="7" rx="1" />
    </svg>
  );
}

export function IconOps({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="5" y="8" width="42" height="28" rx="2" />
      <path d="M10 28l7-8 6 5 8-10 6 6 5-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 36v6M34 36v6M12 42h28" />
      <circle cx="40" cy="12" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconGrid({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <rect x="1.5" y="1.5" width="5" height="5" />
      <rect x="9.5" y="1.5" width="5" height="5" />
      <rect x="1.5" y="9.5" width="5" height="5" />
      <rect x="9.5" y="9.5" width="5" height="5" />
    </svg>
  );
}

export function IconCode({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 4L1.5 8 5 12M11 4l3.5 4-3.5 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeft({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 9 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M8 1L1 8l7 7" />
    </svg>
  );
}

export function ChevronRight({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 9 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M1 1l7 7-7 7" />
    </svg>
  );
}

export function ChevronDown({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M1 1l6 6 6-6" />
    </svg>
  );
}

export function ChevronUp({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M1 13L12 2l11 11" />
    </svg>
  );
}
