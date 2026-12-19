import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from Zuhaib EFI Automobiles workshop in Dera Ismail Khan (DIK): EFI diagnostics, ECU work, hybrid service and mechanical repairs.",
  alternates: { canonical: "/gallery" },
};

const photos = [
  { title: "EFI Diagnostics", src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85" },
  { title: "Sensor Testing", src: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=85" },
  { title: "ECU Repair", src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85" },
  { title: "Hybrid Service", src: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85" },
  { title: "Engine Work", src: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85" },
  { title: "Delivered Vehicle", src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85" },
];

export default function GalleryPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">Our Work</p>
          <h1>
            Work <em>Gallery</em>
          </h1>
          <p>A look at the vehicles and repairs we handle at Zuhaib EFI Automobiles.</p>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Gallery</span>
          </nav>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-inner">
          <div className="gallery-grid">
            {photos.map((photo) => (
              <figure className="gallery-item" key={photo.title}>
                <div
                  className="gallery-image"
                  style={{ backgroundImage: `url("${photo.src}")` }}
                  role="img"
                  aria-label={photo.title}
                />
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
