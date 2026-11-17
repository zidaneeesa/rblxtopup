"use client";

import React, { useState } from "react";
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
  CreditCard,
  AlertCircle,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

export default function Products() {
  const [username, setUsername] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<RobuxPackage>(
    siteConfig.packages.find((p) => p.isPopular) || siteConfig.packages[2]
  );
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(
    siteConfig.paymentMethods[0]
  );
  const [error, setError] = useState<string | null>(null);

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

    setError(null);
    const waUrl = generateWhatsAppLink({
      username: username.trim(),
      selectedPackage,
      selectedPayment,
    });
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const paymentIcon = (iconName: string) => {
    switch (iconName) {
      case "QrCode":
        return <QrCode size={18} color="#06b6d4" aria-hidden="true" />;
      case "Wallet":
        return <Wallet size={18} color="#ff5e2b" aria-hidden="true" />;
      default:
        return <CreditCard size={18} color="#38bdf8" aria-hidden="true" />;
    }
  };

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

      <form onSubmit={handleCheckout} noValidate className="order-form-container">
        {/* Step 1: Username (Di dalam card dengan header rapi) */}
        <div className="order-card-box">
          <div className="card-step-header">
            <span className="step-circle" aria-hidden="true">1</span>
            <h3 className="step-header-text">Masukkan Username Roblox</h3>
          </div>

          <div className="card-step-body">
            <label htmlFor="roblox-username-input" className="form-input-label">
              Username akun Roblox tujuan (bukan Display Name)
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
                aria-describedby={error ? "username-error username-hint" : "username-hint"}
                aria-invalid={error ? "true" : "false"}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(null);
                }}
              />
            </div>

            {error && (
              <div id="username-error" className="form-error-row" role="alert">
                <AlertCircle size={15} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div id="username-hint" className="input-hint-row">
              <ShieldAlert size={14} color="#ff5e2b" aria-hidden="true" />
              <span>{siteConfig.notice}</span>
            </div>
          </div>
        </div>

        {/* Step 2: Robux Packages */}
        <div className="order-card-box" id="packages-box">
          <div className="card-step-header">
            <span className="step-circle" aria-hidden="true">2</span>
            <h3 className="step-header-text">Pilih Nominal Robux</h3>
          </div>

          <div className="card-step-body">
            <div className="packages-card-grid" role="radiogroup" aria-label="Paket Robux">
              {siteConfig.packages.map((pkg) => {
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
                    {pkg.badge && <span className="package-badge-tag">{pkg.badge}</span>}
                    <div className="package-item-header">
                      <span className="package-item-name">{pkg.name}</span>
                    </div>
                    <div className="package-item-pricing">
                      <span className="package-current-price">{formatRupiah(pkg.price)}</span>
                      {pkg.originalPrice && (
                        <span className="package-strike-price">{formatRupiah(pkg.originalPrice)}</span>
                      )}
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

        {/* Step 3: Payment Method */}
        <div className="order-card-box">
          <div className="card-step-header">
            <span className="step-circle" aria-hidden="true">3</span>
            <h3 className="step-header-text">Pilih Metode Pembayaran</h3>
          </div>

          <div className="card-step-body">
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
          </div>
        </div>

        {/* Step 4: Summary & WhatsApp CTA */}
        <div className="summary-card-box" aria-live="polite">
          <div className="summary-header-row">
            <ReceiptText size={18} color="#ff5e2b" aria-hidden="true" />
            <span>Rincian Pembelian</span>
          </div>

          <div className="summary-line-item">
            <span className="line-label">Target Akun Roblox</span>
            <span className="line-value">
              {username.trim() ? `@${username.trim()}` : "Belum diisi"}
            </span>
          </div>

          <div className="summary-line-item">
            <span className="line-label">Paket Dipilih</span>
            <span className="line-value">
              {selectedPackage.name} ({selectedPackage.robux.toLocaleString()} R$)
            </span>
          </div>

          <div className="summary-line-item">
            <span className="line-label">Metode Pembayaran</span>
            <span className="line-value">{selectedPayment.name}</span>
          </div>

          <div className="summary-total-line">
            <span>Total Pembayaran:</span>
            <span className="total-highlight-price">{formatRupiah(selectedPackage.price)}</span>
          </div>

          <button type="submit" className="btn-wa-checkout">
            <MessageCircle size={20} aria-hidden="true" />
            <span>Beli Sekarang via WhatsApp</span>
          </button>

          <p className="summary-note-text">
            Format pesanan otomatis dibuat di WhatsApp admin. Anda tinggal menekan tombol kirim di WhatsApp.
          </p>
        </div>
      </form>
    </section>
  );
}
