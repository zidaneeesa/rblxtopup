import React from "react";
import { siteConfig } from "../content/site";
import { ArrowDown, ShieldCheck, Zap, Lock, MessageCircle } from "lucide-react";

export default function Hero() {
  const waConsultUrl = `https://wa.me/${siteConfig.adminWhatsApp}?text=${encodeURIComponent(
    "Halo Admin RbxTopup, saya mau tanya seputar topup Robux."
  )}`;

  return (
    <section className="landing-hero-section" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-main-title">
        Top Up Robux Murah, Kilat &amp; <span className="title-highlight">100% Legal</span>
      </h1>

      <p className="hero-main-desc">
        {siteConfig.description}
      </p>

      {/* CTA Buttons */}
      <div className="hero-cta-buttons">
        <a href="#order-section" className="btn-cta-primary">
          <ArrowDown size={18} aria-hidden="true" />
          <span>Pilih Nominal Robux</span>
        </a>
        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta-secondary"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>Tanya Admin WA</span>
        </a>
      </div>

      {/* 3 Value & Trust Pillars (Directly bridges Hero to the Order Form) */}
      <div className="hero-value-pillars">
        <div className="pillar-item">
          <div className="pillar-icon-box">
            <Lock size={20} className="pillar-icon" aria-hidden="true" />
          </div>
          <div className="pillar-text">
            <span className="pillar-title">Tanpa Password Akun</span>
            <span className="pillar-sub">Hanya membutuhkan Username Roblox Anda</span>
          </div>
        </div>

        <div className="pillar-item">
          <div className="pillar-icon-box">
            <Zap size={20} className="pillar-icon" aria-hidden="true" />
          </div>
          <div className="pillar-text">
            <span className="pillar-title">Proses Cepat &amp; Legal</span>
            <span className="pillar-sub">Jalur resmi via Gamepass Roblox</span>
          </div>
        </div>

        <div className="pillar-item">
          <div className="pillar-icon-box">
            <ShieldCheck size={20} className="pillar-icon" aria-hidden="true" />
          </div>
          <div className="pillar-text">
            <span className="pillar-title">Garansi Pesanan</span>
            <span className="pillar-sub">Dana kembali penuh jika terjadi kendala</span>
          </div>
        </div>
      </div>
    </section>
  );
}
