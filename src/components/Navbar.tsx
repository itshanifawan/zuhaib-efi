"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { PhoneIcon } from "./Icons";

const links = [
  { name: "Home", href: "/" },
  { name: "Our Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Our Experience", href: "/experience" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Logo onClick={() => setOpen(false)} />

        <nav
          id="primary-navigation"
          className={`nav-links ${open ? "mobile-open" : ""}`}
          aria-label="Primary navigation"
        >
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "active" : ""}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
              >
                {link.name}
              </Link>
            );
          })}
          <a href="tel:+923001234567" className="contact-button nav-call-mobile">
            <PhoneIcon size={16} /> +92 3169847727
          </a>
        </nav>

        <a href="tel:+923001234567" className="contact-button nav-call-desktop">
          <PhoneIcon size={16} /> +92 3169847727
        </a>

        <button
          className="menu-button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
          type="button"
        >
          <span className={`burger ${open ? "burger-open" : ""}`} />
        </button>
      </div>
    </header>
  );
}
