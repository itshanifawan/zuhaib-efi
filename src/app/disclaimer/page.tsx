import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Read the Disclaimer for Zuhaib EFI Automobiles, Dera Ismail Khan (DIK), KPK. Website information is provided for general guidance about our car services.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Legal</p>
          <h1>
            Website <em>Disclaimer</em>
          </h1>
          <p>
            The information on this website is provided for general guidance about Zuhaib EFI Automobiles
            and our automotive services in Dera Ismail Khan (DIK), KPK.
          </p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Disclaimer</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="about-card" style={{ maxWidth: "900px" }}>
            <div className="section-title">
              <span className="eyebrow">Zuhaib EFI Automobiles</span>
              <h2>
                Important <em>Information</em>
              </h2>
            </div>

            <p><strong>Last updated:</strong> 2026</p>

            <p>
              Zuhaib EFI Automobiles makes reasonable efforts to keep the information on this website accurate and up to date.
              However, all content is provided for general informational purposes only.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>Service Information</h3>
            <p>
              Service descriptions, availability, pricing, and vehicle outcomes may vary depending on the vehicle condition,
              model, and inspection results. Final diagnosis and recommendations are provided after proper vehicle inspection.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>No Professional Guarantee</h3>
            <p>
              Website content should not be considered a substitute for an in-person vehicle diagnosis. For accurate advice,
              please contact us directly or visit our workshop in Dera Ismail Khan (DIK), KPK.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>External Links</h3>
            <p>
              This website may include links to external websites or platforms. We do not control and are not responsible for
              the content, availability, or practices of third-party sites.
            </p>

            <h3 style={{ color: "#fff", margin: "22px 0 10px", fontSize: "20px" }}>Contact</h3>
            <p>
              For questions about this disclaimer, contact us at{" "}
              <a href="mailto:info@zuhaibefiautos.com" style={{ color: "#ff6475" }}>info@zuhaibefiautos.com</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
