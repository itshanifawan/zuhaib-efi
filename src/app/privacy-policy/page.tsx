import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of Zuhaib EFI Automobiles, Dera Ismail Khan (DIK), KPK. Learn how we handle contact information and website inquiries.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Legal</p>
          <h1>
            Privacy <em>Policy</em>
          </h1>
          <p>
            This Privacy Policy explains how Zuhaib EFI Automobiles collects, uses, and protects
            information when you visit our website or contact us.
          </p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="about-card" style={{ maxWidth: "900px" }}>
            <div className="section-title">
              <span className="eyebrow">Zuhaib EFI Automobiles</span>
              <h2>
                Your Privacy <em>Matters</em>
              </h2>
            </div>

            <p><strong>Last updated:</strong> 2026</p>

            <p>
              Zuhaib EFI Automobiles (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates this website to provide
              information about our EFI, hybrid, electrical, and mechanical car services in Dera Ismail Khan (DIK), KPK, Pakistan.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>Information We Collect</h3>
            <p>
              When you contact us through WhatsApp, email, phone, or the appointment form, we may receive information such as your
              name, phone number, vehicle details, service request, and any message you choose to send.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>How We Use Information</h3>
            <p>
              We use the information you provide to respond to inquiries, schedule appointments, provide requested services,
              and improve customer communication. We do not sell your personal information.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>Cookies &amp; Analytics</h3>
            <p>
              This website may use basic cookies or third-party tools (such as Google Search Console or analytics services)
              to understand website performance and improve user experience.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>Third-Party Links</h3>
            <p>
              Our website may contain links to third-party platforms such as WhatsApp, Facebook, LinkedIn, or GitHub.
              We are not responsible for the privacy practices of those external websites.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>Contact Us</h3>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:info@zuhaibefiautos.com" style={{ color: "#ff6475" }}>info@zuhaibefiautos.com</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
