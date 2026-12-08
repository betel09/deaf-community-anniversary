
"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { language, toggleLanguage } = useLanguage();
  const isAmharic = language === "am";

  const links = [
    { label: isAmharic ? "መነሻ" : "Home", href: "#home" },
    { label: isAmharic ? "ስለ በዓሉ" : "About", href: "#invitation" },
    { label: isAmharic ? "መርሐ ግብር" : "Programs", href: "#programs" },
    { label: isAmharic ? "የዝግጅት ክፍሎች" : "Highlights", href: "#highlights" },
    { label: isAmharic ? "ቦታ" : "Location", href: "#location" },
    { label: isAmharic ? "ግብዣ አጋራ" : "Share", href: "#share" },
  ];

  return (
    <nav className="main-navbar">
      <a href="#home" className="navbar-brand">
        <Image
          src="/church-logo.webp"
          alt="Debre Berhan Kidist Selassie Church"
          width={55}
          height={55}
          className="navbar-logo"
          priority
        />

        <span>
          {isAmharic
            ? "የክብረ በዓሉ ግብዣ"
            : "Anniversary Invitation"}
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}

        <button
          className="language-toggle"
          onClick={() => {
            toggleLanguage();
            setMenuOpen(false);
          }}
          aria-label={isAmharic ? "Switch to English" : "ወደ አማርኛ ቀይር"}
        >
          {isAmharic ? "ENGLISH" : "አማርኛ"}
        </button>
      </div>
    </nav>
  );
}
