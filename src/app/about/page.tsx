import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zuhaib EFI Automobiles - the best EFI centre in Dera Ismail Khan (DIK), KPK, specializing in EFI, hybrid, electrical, and mechanical car services.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Zuhaib EFI Automobiles",
    description:
      "Trusted EFI and hybrid car specialists in Dera Ismail Khan (DIK), KPK with hands-on experience and modern diagnostic tools.",
    url: "/about",
  },
};

const points = [
  {
    title: "EFI & Hybrid Expertise",
    text: "We specialize in modern vehicle systems including EFI diagnostics, ECU issues, sensors, and hybrid technology.",
  },
  {
    title: "Accurate Diagnostics",
    text: "We focus on finding the real fault first, so you get the right repair instead of unnecessary part changes.",
  },
  {
    title: "Modern Tools & Techniques",
    text: "Our workshop uses up-to-date scanning and diagnostic methods for today's vehicles.",
  },
  {
    title: "Customer Satisfaction First",
    text: "We believe in honest advice, reliable workmanship, and service that keeps customers coming back.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Who We Are</p>
          <h1>
            About <em>Zuhaib EFI Automobiles</em>
          </h1>
          <p>
            Your trusted partner for EFI, hybrid, and modern automotive solutions in Dera Ismail Khan (DIK), KPK.
            We combine hands-on experience with professional diagnostics to keep your vehicle running at its best.
          </p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">About Us</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="about-page-grid">
            <div className="about-card">
              <div className="section-title">
                <span className="eyebrow">Our Story</span>
                <h2>
                  Built on Experience, <em>Driven by Trust</em>
                </h2>
              </div>
              <p>
                Zuhaib EFI Automobiles was built to solve the problems modern car owners face every day in Dera Ismail Khan -
                from check-engine lights and poor fuel average to complex EFI and hybrid system faults. If you are searching for
                the best EFI centre in DIK or an EFI shop near me, our team is here to help.
              </p>
              <p>
                With over 6 years of hands-on experience, we handle everything from advanced scanning and
                ECU diagnostics to electrical and mechanical repairs. Our goal is simple: give every customer
                a clear diagnosis, quality work, and a vehicle they can drive with confidence.
              </p>
              <p>
                Whether you drive a Toyota, Honda, Suzuki, Hyundai, Kia, or another modern vehicle, we
                treat every job with the same care and attention to detail.
              </p>
            </div>

            <div className="about-points">
              {points.map((point) => (
                <div className="about-point" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="page-cta">
            <div>
              <h2>Need a trusted auto specialist?</h2>
              <p>Talk to our team and get the right service for your vehicle.</p>
            </div>
            <Link className="btn btn-red" href="/contact">Get in Touch &rarr;</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

