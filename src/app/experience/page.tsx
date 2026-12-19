import type { Metadata } from "next";
import Link from "next/link";
import { StarIcon, CarIcon, WrenchIcon, CheckCircleIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Discover the hands-on experience of Zuhaib EFI Automobiles in EFI diagnostics, hybrid systems, ECU programming, and modern vehicle repair in Dera Ismail Khan (DIK), KPK.",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Experience | Zuhaib EFI Automobiles",
    description:
      "6+ years of hands-on experience in EFI, hybrid, auto electrical, and mechanical car services.",
    url: "/experience",
  },
};

const stats = [
  { Icon: StarIcon, value: "6+", label: "Years of Hands-On Experience" },
  { Icon: CarIcon, value: "1000+", label: "Satisfied Clients" },
  { Icon: WrenchIcon, value: "500+", label: "Successful Repairs" },
  { Icon: CheckCircleIcon, value: "99%", label: "Customer Satisfaction" },
];

const expertise = [
  "EFI system diagnostics and repair",
  "ECU scanning, programming, and fault tracing",
  "Sensor and actuator testing (MAP, MAF, TPS, IAC, O2)",
  "Hybrid battery and inverter system inspection",
  "Auto electrical wiring and circuit repair",
  
];

const brands = ["Toyota", "Honda", "Suzuki", "Hyundai", "Kia", "and other modern vehicles"];

export default function ExperiencePage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Our Experience</p>
          <h1>
            Real Experience. <em>Real Results.</em>
          </h1>
          <p>
            With over 6 years of hands-on experience in EFI, hybrid, and modern automotive systems,
            Zuhaib EFI Automobiles delivers accurate diagnostics and dependable repairs.
          </p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Experience</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="section-title">
            <span className="eyebrow">Proven Track Record</span>
            <h2>
              Experience You Can <em>Count On</em>
            </h2>
            <p>
              We&apos;ve helped drivers across Dera Ismail Khan (DIK), KPK, and beyond solve tough car problems with the right tools and practical know-how.
            </p>
          </div>

          <div className="experience-stats-grid">
            {stats.map((stat) => (
              <div className="experience-stat-card" key={stat.label}>
                <span className="icon" aria-hidden="true"><stat.Icon size={30} /></span>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="experience-details">
            <div className="experience-detail-card">
              <h3>Areas of Expertise</h3>
              <ul>
                {expertise.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="experience-detail-card">
              <h3>Vehicles We Work On</h3>
              <p>
                We work on a wide range of local and imported vehicles, with strong experience in popular brands including:
              </p>
              <ul style={{ marginTop: "14px" }}>
                {brands.map((brand) => (
                  <li key={brand}>{brand}</li>
                ))}
              </ul>
              <p style={{ marginTop: "16px" }}>
                From daily-use cars to modern hybrid vehicles, we bring the same level of care and technical attention to every job.
              </p>
            </div>
          </div>

          <div className="page-cta">
            <div>
              <h2>Put our experience to work for your car.</h2>
              <p>Book a visit or contact us for professional diagnostics and repair.</p>
            </div>
            <Link className="btn btn-red" href="/contact">Contact Us &rarr;</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

