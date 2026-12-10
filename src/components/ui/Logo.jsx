export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" />
      <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1" opacity=".7" />
      <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1" opacity=".5" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}
