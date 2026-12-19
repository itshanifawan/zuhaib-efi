import Link from "next/link";
import Logo from "./Logo";
import { FacebookIcon, YouTubeIcon, InstagramIcon, TikTokIcon, PinIcon } from "./Icons";

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-logo">
          <Logo size="lg" />
        </div>

        <div className="footer-motto">Drive Smooth &nbsp;&bull;&nbsp; Stay Safe</div>

        <div className="footer-social">
          <strong>Follow Us:</strong>
          <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><FacebookIcon size={16} /></a>
          <a href="https://www.youtube.com/" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><YouTubeIcon size={16} /></a>
          <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><InstagramIcon size={16} /></a>
          <a href="https://www.tiktok.com/" aria-label="TikTok" target="_blank" rel="noopener noreferrer"><TikTokIcon size={16} /></a>
        </div>

        <div className="footer-location">
          <PinIcon size={28} className="footer-pin" />
          <p>
            <strong>Location:</strong>
            <br />
            Dera Ismail Khan (DIK), KPK, Pakistan
          </p>
        </div>
      </footer>

      <div className="copyright">
        <span>&copy; 2026 Zuhaib EFI Automobiles. All Rights Reserved.</span>
        <span className="copyright-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span aria-hidden="true">|</span>
          <Link href="/disclaimer">Disclaimer</Link>
        </span>
      </div>
    </>
  );
}
