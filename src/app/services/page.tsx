import type { Metadata } from "next";
import Link from "next/link";
import AppointmentSection from "@/components/AppointmentSection";

export const metadata: Metadata = {
  title: "EFI Car Services in Dera Ismail Khan (DIK)",
  description:
    "Explore EFI diagnostics, sensor and actuator repair, ECU programming, hybrid car service, and mechanical repairs at Zuhaib EFI Automobiles - a trusted EFI shop in DIK, KPK.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "EFI Car Services in Dera Ismail Khan (DIK) | Zuhaib EFI Automobiles",
    description:
      "Complete automotive care in DIK including EFI diagnostics, ECU programming, hybrid car service, and mechanical repairs.",
    url: "/services",
  },
};

const services = [
  {
    number: "01",
    title: "EFI Systems",
    description:
      "We diagnose and repair modern electronic fuel injection systems to restore power, fuel efficiency, and smooth engine performance.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=85",
    points: ["Injector testing and service", "Fuel pump diagnosis", "EFI fault finding", "Performance and mileage issues"],
  },
  {
    number: "02",
    title: "Sensors & Actuators",
    description:
      "Faulty sensors can cause poor pickup, rough idle, and warning lights. We test and repair the components your engine depends on.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85",
    points: ["MAP, MAF, TPS, IAC sensors", "Oxygen sensor diagnosis", "Actuator inspection", "Accurate live-data scanning"],
  },
  {
    number: "03",
    title: "ECU & Electrical",
    description:
      "From ECU faults to wiring issues, we handle complex auto-electrical problems with proper diagnostic tools and careful repair.",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
    points: ["ECU diagnostics and programming", "Wiring and circuit repair", "Electrical fault tracing", "Warning light troubleshooting"],
  },
  {
    number: "04",
    title: "Hybrid Cars",
    description:
      "Hybrid vehicles need specialized care. We provide reliable inspection and service for hybrid systems to keep your car safe and efficient.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=85",
    points: ["Hybrid battery inspection", "Inverter and system checks", "Hybrid warning diagnosis", "Preventive maintenance"],
  },
  {
    number: "05",
    title: "Engine Oil Change",
    description:
      "We also handle engine oil change with compatible solution.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=85",
    points: ["We also change the engine oil while keeping the car’s specific compatibility and technical requirements in mind. Before performing the service, we carefully check which grade, viscosity, and oil type is recommended for that particular vehicle. This ensures that the engine runs smoothly, maintains good performance, and avoids any long‑term damage. Our goal is to provide maintenance that is not only timely but also perfectly suited to the car’s design, so the customer gets reliable and safe service every time."],
  },
  {
    number: "06",
    title: "Car Scanning & Diagnostics",
    description:
      "Our advanced scanning helps identify the real issue quickly, saving time and preventing unnecessary part replacements.",
    image:
      "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=1200&q=85",
    points: ["Computerized scanning", "Fault code analysis", "Live sensor data", "Clear repair recommendations"],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">What We Do</p>
          <h1>
            Our <em>Services</em>
          </h1>
          <p>
            Complete automotive care under one roof in Dera Ismail Khan (DIK), KPK. From EFI diagnostics to hybrid systems
            and mechanical repairs, Zuhaib EFI Automobiles is the EFI shop near you that delivers reliable service you can trust.
          </p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Our Services</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="section-title">
            <span className="eyebrow">Professional Auto Care</span>
            <h2>
              Services Built for <em>Modern Vehicles</em>
            </h2>
            <p>
              We use modern tools, hands-on experience, and honest diagnostics to fix the real problem
              and keep your vehicle performing at its best.
            </p>
          </div>

          <div className="services-detail-grid">
            {services.map((service) => (
              <article className="service-detail-card" key={service.number}>
                <div
                  className="service-detail-image"
                  style={{ backgroundImage: `url("${service.image}")` }}
                  role="img"
                  aria-label={service.title}
                >
                  <span className="service-number">{service.number}</span>
                </div>
                <div className="service-detail-body">
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Link className="service-link" href="/contact">
                    Book this service <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="page-cta">
            <div>
              <h2>Not sure what your car needs?</h2>
              <p>Bring it in for a proper diagnosis and we&apos;ll guide you with the right solution.</p>
            </div>
            <Link className="btn btn-red" href="/contact">Contact Us &rarr;</Link>
          </div>
        </div>
      </section>

      <AppointmentSection />
    </main>
  );
}

