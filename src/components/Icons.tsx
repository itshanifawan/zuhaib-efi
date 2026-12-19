import type { ReactNode } from "react";

type IconProps = { size?: number; className?: string };

function Svg({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Svg>
);
export const WrenchIcon = (p: IconProps) => (
  <Svg {...p}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></Svg>
);
export const PlayIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9.5" /><path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" /></Svg>
);
export const ArrowIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);
export const EngineIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 10v5M21 10v5M6 8h3l1-2h5l1 2h1l2 2v6l-2 2H8l-2-2v-3H3" /><path d="M10 13h4" /></Svg>
);
export const ChipIcon = (p: IconProps) => (
  <Svg {...p}><rect x="6" y="6" width="12" height="12" rx="1.5" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></Svg>
);
export const HybridCarIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 17v-4l2-5h14l2 5v4M3 17h18M3 17v2h3v-2M18 17v2h3v-2" /><circle cx="7.5" cy="14" r=".8" fill="currentColor" /><circle cx="16.5" cy="14" r=".8" fill="currentColor" /><path d="M12 2v3M10.5 3.5h3" /></Svg>
);
export const CarIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 17v-4l2-5h14l2 5v4M3 17h18M3 17v2h3v-2M18 17v2h3v-2M5 13h14" /><circle cx="7.5" cy="15" r=".8" fill="currentColor" /><circle cx="16.5" cy="15" r=".8" fill="currentColor" /></Svg>
);
export const GearIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5l1.3 2.4 2.7-.6.9 2.6 2.6.9-.6 2.7 2.4 1.3-2.4 1.3.6 2.7-2.6.9-.9 2.6-2.7-.6L12 21.5l-1.3-2.4-2.7.6-.9-2.6-2.6-.9.6-2.7L2.7 12l2.4-1.3-.6-2.7 2.6-.9.9-2.6 2.7.6z" /></Svg>
);
export const ShieldCheckIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Svg>
);
export const CheckCircleIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9.5" /><path d="M8 12.5l3 3 5-6" /></Svg>
);
export const HandshakeIcon = (p: IconProps) => (
  <Svg {...p}><path d="M2 12l4-4 4 1 3-2 4 3 5-1M2 12l5 5 2-1 1 1 2-1 1 1 4-3 5-3" /></Svg>
);
export const PinIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></Svg>
);
export const MailIcon = (p: IconProps) => (
  <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Svg>
);
export const WhatsAppIcon = ({ size = 24, className }: IconProps) => (
  <svg viewBox="0 0 32 32" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.02 5.32c-5.87 0-10.64 4.77-10.64 10.64 0 1.87.49 3.7 1.42 5.31L5.29 26.7l5.58-1.47a10.6 10.6 0 0 0 5.14 1.31h.01c5.86 0 10.63-4.77 10.63-10.64 0-2.84-1.1-5.52-3.11-7.53a10.56 10.56 0 0 0-7.52-3.05zm0 19.43h-.01a8.83 8.83 0 0 1-4.5-1.23l-.32-.19-3.31.87.88-3.23-.21-.33a8.82 8.82 0 0 1-1.35-4.68c0-4.87 3.97-8.84 8.85-8.84 2.36 0 4.58.92 6.25 2.59a8.78 8.78 0 0 1 2.58 6.25c0 4.87-3.97 8.84-8.84 8.84zm4.85-6.62c-.27-.13-1.58-.78-1.83-.87-.25-.09-.43-.13-.61.13-.18.27-.7.87-.86 1.05-.16.18-.32.2-.59.07-.27-.13-1.13-.42-2.15-1.33-.79-.71-1.33-1.58-1.49-1.85-.16-.27-.02-.41.12-.55.12-.12.27-.32.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.11 2.81.13.18 1.91 2.92 4.63 4.09.65.28 1.15.45 1.54.57.65.21 1.24.18 1.71.11.52-.08 1.58-.65 1.8-1.27.22-.62.22-1.15.16-1.27-.07-.11-.25-.18-.52-.31z" />
  </svg>
);
export const StarIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z" fill="currentColor" /></Svg>
);

export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 14} height={p.size ?? 14} fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06z" /></svg>
);
export const YouTubeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 14} height={p.size ?? 14} fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" /></svg>
);
export const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 14} height={p.size ?? 14} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);
export const TikTokIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 14} height={p.size ?? 14} fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.2 1.6 3.7 3.9 3.9v3a7 7 0 0 1-3.8-1.2v6.2a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.1a2.6 2.6 0 1 0 1.7 2.4V3z" /></svg>
);
