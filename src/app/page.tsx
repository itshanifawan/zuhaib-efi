import type { Metadata } from "next";
import Link from "next/link";
import AppointmentSection from "@/components/AppointmentSection";
import {
  WrenchIcon,
  PlayIcon,
  ArrowIcon,
  PhoneIcon,
  EngineIcon,
  ChipIcon,
  HybridCarIcon,
  CarIcon,
  GearIcon,
  ShieldCheckIcon,
  CheckCircleIcon,
  HandshakeIcon,
  WhatsAppIcon,
  StarIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: {
    absolute: "Best EFI Centre in Dera Ismail Khan (DIK) | Zuhaib EFI Automobiles",
  },
  description:
    "Zuhaib EFI Automobiles is the best EFI centre in Dera Ismail Khan (DIK), KPK. Looking for an EFI shop in DIK or EFI near me? We offer EFI diagnostics, ECU programming, hybrid car service, and mechanical repairs.",
  alternates: {
    canonical: "/",
  },
};

const services = [
  {
    title: "EFI Systems",
    description: "Injectors, Fuel Pump, Sensors & More",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Sensors & Actuators",
    description: "MAP, MAF, TPS, IAC, Oxygen Sensor etc.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "ECU & Electrical",
    description: "ECU Diagnostics, Wiring & Circuit Repair",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Hybrid Cars",
    description: "Battery, Inverter, Hybrid System Service",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Engine Oil Change",
    description: "We also change engine oil while keeping the car’s compatibility in mind.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85",
  },
];

const quickServices = [
  { Icon: EngineIcon, title: "EFI Diagnostics", sub: "& Repair" },
  { Icon: ChipIcon, title: "ECU Programming", sub: "& Coding" },
  { Icon: HybridCarIcon, title: "Hybrid Car", sub: "Service" },
  { Icon: CarIcon, title: "Advanced", sub: "Car Scanning" },
  { Icon: GearIcon, title: "Auto-Electrical", sub: "& Mechanical Work" },
];

const stats = [
  { Icon: CarIcon, value: "1000+", label: "Satisfied Clients" },
  { Icon: WrenchIcon, value: "500+", label: "Successful Repairs" },
  { Icon: CheckCircleIcon, value: "99%", label: "Happy Customers" },
  { Icon: HandshakeIcon, value: "Trusted in", label: "DIK, KPK & Beyond" },
];

const brands = ["Toyota", "Honda", "Suzuki", "Hyundai", "Kia"];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-kicker">
            Diagnose <i>&bull;</i> Repair <i>&bull;</i> Upgrade
          </p>

          <h1>
            Zuhaib EFI
            <span>Automobiles</span>
          </h1>

          <h2>Your Trusted Partner for EFI, Hybrid &amp; Modern Automotive Solutions</h2>

          <p className="hero-description">
            The best EFI centre in Dera Ismail Khan (DIK), KPK. From engine diagnostics to
            advanced hybrid systems &ndash; we keep your vehicle in peak performance.
          </p>

          <div className="hero-actions">
            <a className="btn btn-red" href="#appointment">
              <WrenchIcon size={18} /> Book Your Service <ArrowIcon size={16} />
            </a>
            <Link className="btn btn-outline" href="https://www.bing.com/videos/riverview/relatedvideo?q=efi+diagnostic+video&&mid=CFEDF4B11A46AE7F7855CFEDF4B11A46AE7F7855&churl=https%3a%2f%2fwww.tiktok.com%2f%40efiexpert&mmscn=stvo&FORM=VRDGAR">
              <PlayIcon size={20} /> Watch Intro
            </Link>
          </div>
        </div>

        <div className="experience-badge">
          <ShieldCheckIcon size={54} className="badge-shield-icon" />
          <div>
            <strong>6+ Years</strong>
            <span>of Hands-On Experience</span>
            <small>in EFI, Hybrid &amp; Auto Electronics</small>
          </div>
        </div>
      </section>

      {/* QUICK SERVICES */}
      <section className="quick-services" aria-label="Quick services">
        {quickServices.map(({ Icon, title, sub }) => (
          <div className="quick-service" key={title}>
            <Icon size={38} className="quick-icon" />
            <p>
              {title}
              <br />
              {sub}
            </p>
          </div>
        ))}
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span />
          <h2>
            Our <em>Services</em>
          </h2>
          <span />
          <p>Complete Automotive Care Under One Roof</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div
                className="service-image"
                style={{ backgroundImage: `url("${service.image}")` }}
                role="img"
                aria-label={service.title}
              />
              <div className="service-card-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link href="/services">
                  Learn More <ArrowIcon size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-section" id="about">
        <div className="about-copy">
          <h2>
            Why Choose
            <br />
            Zuhaib <em>EFI Automobiles?</em>
          </h2>
          <p className="about-description">
            We combine technical expertise with hands-on experience to deliver reliable,
            affordable and professional automotive services.
          </p>

          <ul className="check-list">
            <li>6+ Years of EFI &amp; Hybrid Experience</li>
            <li>Expert Diagnostics &amp; Repair</li>
            <li>Modern Tools &amp; Techniques</li>
            <li>Customer Satisfaction First</li>
          </ul>

          <Link className="btn btn-red about-button" href="/about">
            About Us <ArrowIcon size={16} />
          </Link>
        </div>

        <div className="experience-panel">
          <div className="experience-panel-content">
            <StarIcon size={44} className="laurel" />
            <strong>6+ Years</strong>
            <h3>of Hands-On Experience</h3>
            <p>in EFI, Hybrid &amp; Modern Vehicles</p>
            <div className="car-brands">
              {brands.map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar" aria-label="Key stats">
        {stats.map(({ Icon, value, label }) => (
          <div className="stat-item" key={label}>
            <Icon size={36} className="stat-icon" />
            <div>
              <strong>{value}</strong>
              <p>{label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="vehicle-cta" id="contact-cta">
        <div className="vehicle-cta-content">
          <h2>
            Get Your Vehicle
            <br />
            Checked <em>Today!</em>
          </h2>
          <p>
            Don&apos;t let small issues turn into big problems.
            <br className="desktop-break" /> Book your service now and drive with confidence.
          </p>
          <div className="cta-actions">
            <a className="btn btn-red" href="tel:+923001234567">
              <PhoneIcon size={18} /> Call Now: +92 3169847727
            </a>
            <a
              className="btn btn-outline"
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={20} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* APPOINTMENT FORM (MongoDB) */}
      <div id="appointment">
        <AppointmentSection />
      </div>
    </main>
  );
}
