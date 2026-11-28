"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  siteConfig,
  formatRupiah,
  generateWhatsAppLink,
  formatOrderMessage,
  RobuxPackage,
  PaymentMethod,
} from "../content/site";
import {
  User,
  ShieldAlert,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
  ReceiptText,
  Maximize2,
  X,
  AlertTriangle,
  BadgeInfo,
  AtSign,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import pricelistImg from "../assets/pricelist.jpg";

export default function Products() {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "ecer" | "no-ecer">("all");
  const [selectedPackage, setSelectedPackage] = useState<RobuxPackage>(
    siteConfig.packages.find((p) => p.isPopular && !p.isOutOfStock) ||
      siteConfig.packages.find((p) => !p.isOutOfStock) ||
      siteConfig.packages[0]
  );
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(
    siteConfig.paymentMethods[0]
  );
  const [isConfirmed18, setIsConfirmed18] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showPosterModal, setShowPosterModal] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyFormat = async () => {
    if (!username.trim()) {
      setError("Isi Username Roblox terlebih dahulu sebelum menyalin format.");
      const inputEl = document.getElementById("roblox-username-input");
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!displayName.trim()) {
      setError("Isi Display Name Roblox terlebih dahulu sebelum menyalin format.");
      const inputEl = document.getElementById("roblox-displayname-input");
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setError(null);
    const textToCopy = formatOrderMessage({
      username: username.trim(),
      displayName: displayName.trim(),
      selectedPackage,
      selectedPayment,
    });

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleMobileQuickAction = () => {
    if (!username.trim()) {
      setError("Isi Username Roblox terlebih dahulu.");
      const inputEl = document.getElementById("roblox-username-input");
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (!displayName.trim()) {
      setError("Isi Display Name Roblox terlebih dahulu.");
      const inputEl = document.getElementById("roblox-displayname-input");
      if (inputEl) {
        inputEl.focus();
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const summaryEl = document.getElementById("summary-box");
    if (summaryEl) {
      summaryEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const filteredPackages = siteConfig.packages.filter((pkg) => {
    if (activeTab === "all") return true;
    return pkg.category === activeTab;
  });

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (siteConfig.isOutOfStock || selectedPackage.isOutOfStock) {
      setError("Paket ini sedang habis stok. Silakan hubungi admin untuk info restock.");
      return;
    }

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

  const renderPaymentBadge = (methodId: string) => {
    switch (methodId) {
      case "qris":
        return <span className="payment-brand-badge badge-qris">QRIS</span>;
      case "dana":
        return <span className="payment-brand-badge badge-dana">DANA</span>;
      case "gopay":
        return <span className="payment-brand-badge badge-gopay">GoPay</span>;
      case "ovo":
        return <span className="payment-brand-badge badge-ovo">OVO</span>;
      case "spay":
        return <span className="payment-brand-badge badge-spay">ShopeePay</span>;
      case "linkaja":
        return <span className="payment-brand-badge badge-linkaja">LinkAja</span>;
      default:
        return <span className="payment-brand-badge badge-default">E-Wallet</span>;
    }
  };

  const isAbove400k = selectedPackage.price > 400000;
  const splitAmount = Math.ceil(selectedPackage.price / 2);

  return (
    <section className="order-section" id="order-section" aria-labelledby="order-title">
      <div className="section-title-wrap">
        <h2 id="order-title" className="order-section-title">
          Form Pemesanan Robux
        </h2>
        <span className="order-section-subtitle">
          Pilih nominal Robux dan selesaikan pesanan langsung via WhatsApp
        </span>
      </div>

      {/* Banner Notifikasi Jika Seluruh Stok Toko Habis */}
      {siteConfig.isOutOfStock && (
        <div className="store-stock-alert" role="alert">
          <AlertTriangle size={22} className="stock-alert-icon" aria-hidden="true" />
          <div className="stock-alert-content">
            <span className="stock-alert-title">PEMBERITAHUAN STOK: SAAT INI STOK ROBUX SEDANG HABIS</span>
            <p className="stock-alert-desc">{siteConfig.outOfStockNotice}</p>
          </div>
        </div>
      )}

      {/* Syarat Akun 18+ Highlight Box */}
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
                <div className="field-label-row">
                  <label htmlFor="roblox-username-input" className="form-input-label">
                    Username Akun Roblox <span className="label-required">*</span>
                  </label>
                  {username.trim().length >= 3 && (
                    <a
                      href={`https://www.roblox.com/search/users?keyword=${encodeURIComponent(username.trim())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-check-roblox"
                      title="Periksa akun ini di Roblox"
                    >
                      <ExternalLink size={12} aria-hidden="true" />
                      <span>Cek Profil</span>
                    </a>
                  )}
                </div>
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
                  <AtSign className="input-left-icon" size={18} aria-hidden="true" />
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
                  Paket Ecer (100 - 400)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "no-ecer"}
                  className={`tab-filter-btn ${activeTab === "no-ecer" ? "active" : ""}`}
                  onClick={() => setActiveTab("no-ecer")}
                >
                  Paket No Ecer (500 - 5.000)
                </button>
              </div>
            </div>
          </div>

          <div className="card-step-body">
            <div className="packages-card-grid" role="radiogroup" aria-label="Paket Robux">
              {filteredPackages.map((pkg) => {
                const isItemOutOfStock = Boolean(pkg.isOutOfStock || siteConfig.isOutOfStock);
                const isSelected = selectedPackage.id === pkg.id && !isItemOutOfStock;

                return (
                  <button
                    type="button"
                    key={pkg.id}
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isItemOutOfStock}
                    className={`package-item-card ${isSelected ? "is-selected" : ""} ${
                      isItemOutOfStock ? "is-out-of-stock" : ""
                    }`}
                    onClick={() => {
                      if (!isItemOutOfStock) {
                        setSelectedPackage(pkg);
                        if (error) setError(null);
                      }
                    }}
                  >
                    <div className="package-card-top">
                      <span className="package-category-pill">
                        {pkg.category === "ecer" ? "Ecer" : "No Ecer"}
                      </span>
                      {isItemOutOfStock ? (
                        <span className="package-badge-tag badge-out-of-stock">Habis</span>
                      ) : (
                        pkg.badge && <span className="package-badge-tag">{pkg.badge}</span>
                      )}
                    </div>

                    <div className="package-item-header">
                      <span className="package-item-name">{pkg.name}</span>
                    </div>

                    <div className="package-item-pricing">
                      <span className="package-current-price">{formatRupiah(pkg.price)}</span>
                      <span className="package-unit-rate">Rp {Math.round(pkg.price / pkg.robux)} / R$</span>
                    </div>

                    <div
                      className={`package-status-indicator ${isSelected ? "selected-text" : ""} ${
                        isItemOutOfStock ? "text-out-of-stock" : ""
                      }`}
                    >
                      {isItemOutOfStock ? (
                        <span>Stok Kosong</span>
                      ) : (
                        <>
                          <CheckCircle2 size={13} aria-hidden="true" />
                          <span>{isSelected ? "Terpilih" : "Pilih Paket"}</span>
                        </>
                      )}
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
                    <div className="payment-badge-wrapper">{renderPaymentBadge(pm.id)}</div>
                    <div className="payment-details">
                      <div className="payment-item-name">{pm.name}</div>
                      <span className="payment-cat-tag">{pm.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Peraturan Pembayaran Box */}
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
        <div className="summary-card-box" id="summary-box" aria-live="polite">
          <div className="summary-header-row">
            <ReceiptText size={18} color="#2563eb" aria-hidden="true" />
            <span>Format Rincian Order WhatsApp</span>
          </div>

          {/* Preview Format Chat WhatsApp */}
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
              PERATURAN PEMBAYARAN<br />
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

          {/* Tombol Dinamis: Kirim Order jika Ready, atau Tanya Restock jika Habis */}
          <div className="summary-actions-wrap">
            {siteConfig.isOutOfStock ? (
              <a
                href={`https://wa.me/${siteConfig.adminWhatsApp}?text=${encodeURIComponent(
                  "Halo Admin WOKSSS STORE, saya mau tanya kapan stok Robux ready / restock lagi ya?"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-restock"
              >
                <MessageCircle size={20} aria-hidden="true" />
                <span>Tanya Jadwal Restock via WhatsApp</span>
              </a>
            ) : (
              <>
                <button type="submit" className="btn-wa-checkout">
                  <MessageCircle size={20} aria-hidden="true" />
                  <span>Kirim Format Order ke WhatsApp</span>
                </button>
                <button
                  type="button"
                  className={`btn-copy-format ${copied ? "is-copied" : ""}`}
                  onClick={handleCopyFormat}
                  aria-label="Salin format rincian order ke clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={18} className="copy-icon-success" aria-hidden="true" />
                      <span>Format Order Berhasil Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={18} aria-hidden="true" />
                      <span>Salin Format Pesanan (Manual)</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>

          <p className="summary-note-text">
            {siteConfig.isOutOfStock
              ? "Stok saat ini sedang kosong. Klik tombol di atas untuk menghubungi admin perihal antrean restock."
              : "Format di atas otomatis dibuat saat Anda menekan tombol. Anda tinggal klik tombol 'Kirim' di WhatsApp."}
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
      {/* Sticky Mobile Quick Action Bar */}
      <div className="mobile-sticky-checkout-bar" aria-hidden="true">
        <div className="sticky-bar-content">
          <div className="sticky-bar-info">
            <span className="sticky-bar-pkg">{selectedPackage.name}</span>
            <span className="sticky-bar-price">{formatRupiah(selectedPackage.price)}</span>
          </div>
          <button
            type="button"
            className="btn-sticky-checkout"
            onClick={handleMobileQuickAction}
          >
            <span>Lanjut Pesan</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
