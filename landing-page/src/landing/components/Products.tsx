"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  siteConfig,
  formatRupiah,
  generateWhatsAppLink,
  RobuxPackage,
  PaymentMethod,
} from "../content/site";
import {
  User,
  ShieldAlert,
  CheckCircle2,
  MessageCircle,
  QrCode,
  Wallet,
  AlertCircle,
  ReceiptText,
  ShieldCheck,
  Maximize2,
  X,
  AlertTriangle,
  BadgeInfo,
  Smile,
} from "lucide-react";
import pricelistImg from "../assets/pricelist.jpg";

export default function Products() {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "ecer" | "no-ecer">("all");
  const [selectedPackage, setSelectedPackage] = useState<RobuxPackage>(
    siteConfig.packages.find((p) => p.isPopular) || siteConfig.packages[4]
  );
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(
    siteConfig.paymentMethods[0]
  );
  const [isConfirmed18, setIsConfirmed18] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showPosterModal, setShowPosterModal] = useState<boolean>(false);

  const filteredPackages = siteConfig.packages.filter((pkg) => {
    if (activeTab === "all") return true;
    return pkg.category === activeTab;
  });

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      setError("Username Roblox wajib diisi sebelum melanjutkan.");
      const inputEl = document.getElementById("roblox-username-input");
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!displayName.trim()) {
      setError("Display Name Roblox wajib diisi sebelum melanjutkan.");
      const inputEl = document.getElementById("roblox-displayname-input");
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setError(null);
    const waUrl = generateWhatsAppLink({
      username: username.trim(),
      displayName: displayName.trim(),
      selectedPackage,
      selectedPayment,
    });
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const paymentIcon = (iconName: string) => {
    switch (iconName) {
      case "QrCode":
        return <QrCode size={18} color="#0284c7" aria-hidden="true" />;
      default:
        return <Wallet size={18} color="#2563eb" aria-hidden="true" />;
    }
  };

  const isAbove400k = selectedPackage.price > 400000;
  const splitAmount = Math.ceil(selectedPackage.price / 2);

  return (
    <section className="order-section" id="order-section" aria-labelledby="order-title">
      <div className="section-title-wrap">
        <h2 id="order-title" className="order-section-title">
          <ShieldCheck size={20} className="title-icon" aria-hidden="true" />
          Form Pemesanan Robux
        </h2>
        <span className="order-section-subtitle">
          Pilih nominal Robux dan selesaikan pesanan langsung via WhatsApp
        </span>
      </div>

      {/* Syarat Akun 18+ Highlight Box (Sesuai Format Poster Teman) */}
      <div className="account-req-banner" id="rules-section">
        <div className="req-badge-circle">18+</div>
        <div className="req-text-wrap">
          <div className="req-title-row">
            <h3 className="req-title">SYARAT AKUN ROBLOX: AKUN HARUS 18+</h3>
            <span className="req-pill-min">Minimal Order 100 Robux</span>
          </div>
          <p className="req-desc">
            Akun harus berusia 18+ atau sudah tertaut dengan akun parent agar Gamepass dapat dibeli tanpa kendala oleh admin. 100% via Username, tidak memerlukan password!
          </p>
        </div>
        <button
          type="button"
          className="btn-view-poster"
          onClick={() => setShowPosterModal(true)}
          aria-label="Lihat poster pricelist resmi"
        >
          <Maximize2 size={15} aria-hidden="true" />
          <span>Lihat Poster</span>
        </button>
      </div>

      <form onSubmit={handleCheckout} noValidate className="order-form-container">
        {/* Step 1: Username & Display Name */}
        <div className="order-card-box">
          <div className="card-step-header">
            <span className="step-circle" aria-hidden="true">1</span>
            <h3 className="step-header-text">Masukkan Username &amp; Display Name Roblox</h3>
          </div>

          <div className="card-step-body">
            <div className="two-fields-row">
              <div className="field-group">
                <label htmlFor="roblox-username-input" className="form-input-label">
                  Username Akun Roblox <span className="label-required">*</span>
                </label>
                <div className="input-field-wrap">
                  <User className="input-left-icon" size={18} aria-hidden="true" />
                  <input
                    id="roblox-username-input"
                    name="roblox-username"
                    type="text"
                    autoComplete="off"
                    className="text-input-field"
                    placeholder="Contoh: RobloxGamer_123"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError(null);
                    }}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="roblox-displayname-input" className="form-input-label">
                  Display Name Roblox <span className="label-required">*</span>
                </label>
                <div className="input-field-wrap">
                  <Smile className="input-left-icon" size={18} aria-hidden="true" />
                  <input
                    id="roblox-displayname-input"
                    name="roblox-displayname"
                    type="text"
                    autoComplete="off"
                    className="text-input-field"
                    placeholder="Contoh: GamerPro"
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value);
                      if (error) setError(null);
                    }}
                  />
                </div>
              </div>
            </div>

            {error && (
              <div id="form-error" className="form-error-row" role="alert">
                <AlertCircle size={15} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Checkbox Konfirmasi 18+ */}
            <label className="checkbox-confirm-row">
              <input
                type="checkbox"
                checked={isConfirmed18}
                onChange={(e) => setIsConfirmed18(e.target.checked)}
                className="checkbox-custom-input"
              />
              <span className="checkbox-label-text">
                Saya mengonfirmasi akun Roblox saya berusia 18+ atau sudah tertaut parent.
              </span>
            </label>

            <div id="username-hint" className="input-hint-row">
              <ShieldAlert size={14} color="#2563eb" aria-hidden="true" />
              <span>{siteConfig.notice}</span>
            </div>
          </div>
        </div>

        {/* Step 2: Robux Packages */}
        <div className="order-card-box" id="packages-box">
          <div className="card-step-header">
            <span className="step-circle" aria-hidden="true">2</span>
            <div className="step-header-with-tabs">
              <h3 className="step-header-text">Pilih Nominal Robux</h3>
              <div className="category-filter-tabs" role="tablist" aria-label="Filter Paket">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "all"}
                  className={`tab-filter-btn ${activeTab === "all" ? "active" : ""}`}
                  onClick={() => setActiveTab("all")}
                >
                  Semua ({siteConfig.packages.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "ecer"}
                  className={`tab-filter-btn ${activeTab === "ecer" ? "active" : ""}`}
                  onClick={() => setActiveTab("ecer")}
                >
                  ⭐ Paket Ecer (100-400)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "no-ecer"}
                  className={`tab-filter-btn ${activeTab === "no-ecer" ? "active" : ""}`}
                  onClick={() => setActiveTab("no-ecer")}
                >
                  🔥 Paket No Ecer (500-5.000)
                </button>
              </div>
            </div>
          </div>

          <div className="card-step-body">
            <div className="packages-card-grid" role="radiogroup" aria-label="Paket Robux">
              {filteredPackages.map((pkg) => {
                const isSelected = selectedPackage.id === pkg.id;
                return (
                  <button
                    type="button"
                    key={pkg.id}
                    role="radio"
                    aria-checked={isSelected}
                    className={`package-item-card ${isSelected ? "is-selected" : ""}`}
                    onClick={() => setSelectedPackage(pkg)}
                  >
                    <div className="package-card-top">
                      <span className="package-category-pill">
                        {pkg.category === "ecer" ? "Ecer" : "No Ecer"}
                      </span>
                      {pkg.badge && <span className="package-badge-tag">{pkg.badge}</span>}
                    </div>

                    <div className="package-item-header">
                      <span className="package-item-name">{pkg.name}</span>
                    </div>

                    <div className="package-item-pricing">
                      <span className="package-current-price">{formatRupiah(pkg.price)}</span>
                    </div>

                    <div className={`package-status-indicator ${isSelected ? "selected-text" : ""}`}>
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{isSelected ? "Terpilih" : "Pilih Paket"}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Payment Method & Payment Rules */}
        <div className="order-card-box">
          <div className="card-step-header">
            <span className="step-circle" aria-hidden="true">3</span>
            <h3 className="step-header-text">Pilih Metode Pembayaran</h3>
          </div>

          <div className="card-step-body">
            <p className="payment-intro-text">
              Pilih metode transfer pembayaran yang Anda gunakan:
            </p>
            <div className="payment-card-grid" role="radiogroup" aria-label="Metode Pembayaran">
              {siteConfig.paymentMethods.map((pm) => {
                const isSelected = selectedPayment.id === pm.id;
                return (
                  <button
                    type="button"
                    key={pm.id}
                    role="radio"
                    aria-checked={isSelected}
                    className={`payment-item-card ${isSelected ? "is-selected" : ""}`}
                    onClick={() => setSelectedPayment(pm)}
                  >
                    <div className="payment-icon-wrapper">{paymentIcon(pm.icon)}</div>
                    <div className="payment-details">
                      <div className="payment-item-name">{pm.name}</div>
                      <span className="payment-cat-tag">{pm.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Peraturan Pembayaran Box (Wajib Sesuai Format Teman) */}
            <div className="payment-rules-box">
              <div className="rules-header">
                <AlertTriangle size={18} className="rules-icon" aria-hidden="true" />
                <span className="rules-title">PERATURAN PEMBAYARAN</span>
              </div>
              <ul className="rules-list">
                {siteConfig.paymentRules.map((rule, idx) => (
                  <li key={idx} className="rules-item">
                    {rule}
                  </li>
                ))}
              </ul>

              {isAbove400k && (
                <div className="rule-400k-alert">
                  <BadgeInfo size={16} aria-hidden="true" />
                  <span>
                    Total pesanan ini <strong>{formatRupiah(selectedPackage.price)}</strong> (di atas 400K), maka wajib transfer 2x: masing-masing <strong>{formatRupiah(splitAmount)}</strong>.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step 4: Summary & WhatsApp CTA */}
        <div className="summary-card-box" aria-live="polite">
          <div className="summary-header-row">
            <ReceiptText size={18} color="#2563eb" aria-hidden="true" />
            <span>Format Rincian Order WhatsApp</span>
          </div>

          {/* Preview Format Chat WhatsApp persis seperti yang akan terkirim */}
          <div className="wa-format-preview-box">
            <div className="wa-preview-line">
              <span className="wa-key">username :</span>
              <span className="wa-val">{username.trim() || "(belum diisi)"}</span>
            </div>
            <div className="wa-preview-line">
              <span className="wa-key">displayname :</span>
              <span className="wa-val">{displayName.trim() || "(belum diisi)"}</span>
            </div>
            <div className="wa-preview-line">
              <span className="wa-key">jumlah robux :</span>
              <span className="wa-val">{selectedPackage.robux.toLocaleString()} Robux ({formatRupiah(selectedPackage.price)})</span>
            </div>
            <div className="wa-preview-line">
              <span className="wa-key">metode pembayaran :</span>
              <span className="wa-val">{selectedPayment.name}</span>
            </div>
            <div className="wa-preview-note">
              ⚠️ PERATURAN PEMBAYARAN<br />
              - Wajib mengisi metode pembayaran yang digunakan.<br />
              - Wajib menyertakan bukti transfer setelah melakukan pembayaran.<br />
              - Jika total TF di atas 400K, wajib TF 2x.<br />
              Harap isi format order dengan lengkap dan benar yaa!<br />
              Terima kasih sudah order di WOKSSS STORE
            </div>
          </div>

          <div className="summary-total-line">
            <span>Total Tagihan:</span>
            <span className="total-highlight-price">{formatRupiah(selectedPackage.price)}</span>
          </div>

          <button type="submit" className="btn-wa-checkout">
            <MessageCircle size={20} aria-hidden="true" />
            <span>Kirim Format Order ke WhatsApp</span>
          </button>

          <p className="summary-note-text">
            Format di atas otomatis dibuat saat Anda menekan tombol. Anda tinggal klik tombol &quot;Kirim&quot; di WhatsApp.
          </p>
        </div>
      </form>

      {/* Modal Poster Pricelist */}
      {showPosterModal && (
        <div
          className="modal-backdrop-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Poster Pricelist Robux by woksss"
          onClick={() => setShowPosterModal(false)}
        >
          <div className="modal-content-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <h3 className="modal-title">Poster Resmi ROBUX by woksss</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setShowPosterModal(false)}
                aria-label="Tutup modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-body-scroll">
              <Image
                src={pricelistImg}
                alt="Pricelist ROBUX VIA USERNAME by woksss"
                className="modal-poster-img"
                sizes="(max-width: 768px) 95vw, 600px"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
