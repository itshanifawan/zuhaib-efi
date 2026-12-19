import Link from "next/link";

export default function Logo({ onClick, size = "md" }: { onClick?: () => void; size?: "md" | "lg" }) {
  return (
    <Link href="/" className={`logo logo-${size}`} onClick={onClick} aria-label="Zuhaib EFI Automobiles home">
      <svg className="logo-car" viewBox="0 0 120 44" aria-hidden="true">
        <path d="M6 30c2-9 12-14 26-15 8-.6 14-6 26-8 14-2 26 1 34 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M6 30c-2 2-2 5 1 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="logo-text">
        <span className="logo-name">Zuhaib</span>
        <span className="logo-sub">EFI Automobiles</span>
      </span>
      <svg className="logo-pulse" viewBox="0 0 60 40" aria-hidden="true">
        <path d="M0 22h16l5-14 8 28 6-18 4 4h21" fill="none" stroke="#e50925" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
