import React from "react";
import Image from "next/image";
import { siteConfig } from "../content/site";
import { ArrowDown, ShieldCheck, Zap, Lock, MessageCircle, AlertTriangle } from "lucide-react";
import bannerImg from "../assets/banner.jpg";

export default function Hero() {
  const waConsultUrl = `https://wa.me/${siteConfig.adminWhatsApp}?text=${encodeURIComponent(
    "Halo Admin woksss, saya mau tanya seputar top up Robux via Username."
  )}`;

  return (
    <section className="landing-hero-section" aria-labelledby="hero-title">
      {/* Top Banner Tag */}
      <div className="hero-badge-tag">
        <span className="badge-dot" aria-hidden="true" />
        <span>TOP UP ROBUX MURAH &amp; TERPERCAYA</span>
      </div>

      <h1 id="hero-title" className="hero-main-title">
        ROBUX VIA USERNAME <span className="title-highlight">by woksss</span>
      </h1>

      <p className="hero-main-desc">
        {siteConfig.description}
      </p>

      {/* Hero Banner Visual */}
      <div className="hero-banner-frame">
        <Image
          src={bannerImg}
          alt="ROBUX VIA USERNAME by woksss - Top Up Robux Murah & Terpercaya"
          priority
          className="hero-banner-img"
          sizes="(max-width: 768px) 100vw, 980px"
        />
      </div>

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

      {/* 3 Value & Trust Pillars */}
      <div className="hero-value-pillars">
        <div className="pillar-item">
          <div className="pillar-icon-box">
            <Lock size={20} className="pillar-icon" aria-hidden="true" />
          </div>
          <div className="pillar-text">
            <span className="pillar-title">100% Tanpa Password</span>
            <span className="pillar-sub">Cukup masukkan Username Roblox tujuan</span>
          </div>
        </div>

        <div className="pillar-item">
          <div className="pillar-icon-box">
            <Zap size={20} className="pillar-icon" aria-hidden="true" />
          </div>
          <div className="pillar-text">
            <span className="pillar-title">Proses Legal &amp; Cepat</span>
            <span className="pillar-sub">Jalur resmi pembelian Gamepass Roblox</span>
          </div>
        </div>

        <div className="pillar-item">
          <div className="pillar-icon-box">
            <ShieldCheck size={20} className="pillar-icon" aria-hidden="true" />
          </div>
          <div className="pillar-text">
            <span className="pillar-title">Garansi Pesanan</span>
            <span className="pillar-sub">Dana kembali jika terjadi kendala teknis</span>
          </div>
        </div>
      </div>
    </section>
  );
}
