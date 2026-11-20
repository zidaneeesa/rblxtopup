"use client";

import React, { useState } from "react";
import { siteConfig } from "../content/site";
import { MessageCircle, Menu, X, Sun, Moon } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waLink = `https://wa.me/${siteConfig.adminWhatsApp}?text=${encodeURIComponent(
    "Halo Admin woksss, saya ingin tanya seputar topup Robux via Username."
  )}`;

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Brand Logo - Official Roblox Tilted Cube + Brand Typography */}
        <a href="#" className="header-brand" aria-label={`${siteConfig.brandTitle} ${siteConfig.brandSubtitle} - Beranda`}>
          <div className="brand-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(16 16) rotate(-15) translate(-16 -16)">
                <rect x="4" y="4" width="24" height="24" rx="4.5" fill="var(--accent-blue)" />
                <rect x="11.5" y="11.5" width="9" height="9" rx="2" fill="var(--bg-card)" />
              </g>
            </svg>
          </div>
          <div className="brand-text-column">
            <span className="brand-text">
              Robux <span className="brand-color">by woksss</span>
            </span>
            <span className="brand-subtext">VIA USERNAME • 100% LEGAL</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="header-nav-links" aria-label="Navigasi Utama">
          <a href="#order-section" className="nav-link">Pilihan Paket</a>
          <a href="#rules-section" className="nav-link">Syarat Akun</a>
          <a href="#features-section" className="nav-link">Keunggulan</a>
          <a href="#how-to-order" className="nav-link">Cara Order</a>
          <a href="#faq-section" className="nav-link">FAQ</a>
        </nav>

        {/* Right Actions: Theme Toggle + WhatsApp Button */}
        <div className="header-actions">
          <button
            type="button"
            className="theme-switch-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
            title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
          >
            {theme === "dark" ? (
              <Sun size={17} color="#38bdf8" aria-hidden="true" />
            ) : (
              <Moon size={17} color="#1d4ed8" aria-hidden="true" />
            )}
            <span className="theme-switch-label">
              {theme === "dark" ? "Terang" : "Gelap"}
            </span>
          </button>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta-btn"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Chat Admin</span>
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown-menu">
          <a
            href="#order-section"
            className="mobile-dropdown-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Pilihan Paket
          </a>
          <a
            href="#rules-section"
            className="mobile-dropdown-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Syarat Akun (18+)
          </a>
          <a
            href="#features-section"
            className="mobile-dropdown-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Keunggulan
          </a>
          <a
            href="#how-to-order"
            className="mobile-dropdown-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Cara Order
          </a>
          <a
            href="#faq-section"
            className="mobile-dropdown-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            FAQ
          </a>
        </div>
      )}
    </header>
  );
}
