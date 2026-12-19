import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  const phone = "923169847727";
  const message = encodeURIComponent("Hello Zuhaib EFI Automobiles, I need help with my car.");
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="whatsapp-float-icon" aria-hidden="true">
        <WhatsAppIcon size={28} />
      </span>
      <span className="whatsapp-float-text">WhatsApp</span>
    </a>
  );
}
