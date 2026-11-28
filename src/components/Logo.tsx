/** The Docent mark: a picture frame with a numbered stop sticker. */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#1d4e89" />
      <rect x="4.5" y="5.5" width="12" height="10" rx="1" fill="none" stroke="#ffffff" strokeWidth="1.6" />
      <path d="M6.5 13.5l2.8-3 2.2 2.2 1.6-1.4 2 2.2" stroke="#ffffff" strokeWidth="1.3" fill="none" strokeLinejoin="round" />
      <circle cx="17" cy="16.5" r="3.6" fill="#f4b942" />
    </svg>
  );
}
