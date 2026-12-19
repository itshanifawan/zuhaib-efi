import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon, MailIcon, PinIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Zuhaib EFI Automobiles in Dera Ismail Khan (DIK), KPK. Reach the best EFI centre near you via WhatsApp, email, or visit our workshop address.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Zuhaib EFI Automobiles",
    description:
      "Get in touch with Zuhaib EFI Automobiles through WhatsApp, email, or our workshop address.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Get In Touch</p>
          <h1>
            Contact <em>Us</em>
          </h1>
          <p>
            Have a question or need car service? Reach out to Zuhaib EFI Automobiles in Dera Ismail Khan (DIK), KPK
            through WhatsApp, email, or visit our workshop.
          </p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Contact</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="section-title" style={{ textAlign: "center" }}>
            <span className="eyebrow">Contact Details</span>
            <h2>
              We&apos;re Here to <em>Help</em>
            </h2>
            <p style={{ marginLeft: "auto", marginRight: "auto" }}>
              Contact us using any of the options below.
            </p>
          </div>

          <div className="contact-grid">
            <article className="contact-card">
              <div className="contact-card-icon" aria-hidden="true"><WhatsAppIcon size={28} /></div>
              <h2>WhatsApp</h2>
              <p>Message us on WhatsApp for quick assistance and service inquiries.</p>
              <a
                className="contact-value"
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
              >
                +92 3169847727
              </a>
            </article>

            <article className="contact-card">
              <div className="contact-card-icon" aria-hidden="true"><MailIcon size={28} /></div>
              <h2>Email</h2>
              <p>Send us an email and we&apos;ll get back to you as soon as possible.</p>
              <a className="contact-value" href="mailto:info@zuhaibefiautos.com">
                info@zuhaibefiautos.com
              </a>
            </article>

            <article className="contact-card">
              <div className="contact-card-icon" aria-hidden="true"><PinIcon size={28} /></div>
              <h2>Address</h2>
              <p>Visit our workshop for EFI, hybrid, and mechanical car services.</p>
              <span className="contact-value">
               Fawara Chowk<br />Dera Ismail Khan (DIK), KPK, Pakistan
              </span>
            </article>
          </div>

        </div>
      </section>
    </main>
  );
}

