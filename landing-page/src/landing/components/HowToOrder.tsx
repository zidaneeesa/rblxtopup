import React from "react";
import { siteConfig } from "../content/site";

export default function HowToOrder() {
  return (
    <section className="info-module-section" id="how-to-order" aria-labelledby="steps-title">
      <div className="section-title-wrap">
        <h2 id="steps-title" className="module-title">
          Alur Pengiriman Robux (Via Gamepass)
        </h2>
        <span className="order-section-subtitle">
          Proses resmi &amp; 100% legal tanpa pernah meminta password akun Roblox Anda
        </span>
      </div>

      <div className="steps-card-grid">
        {siteConfig.steps.map((st) => (
          <div key={st.step} className="step-item-box">
            <span className="step-badge-num" aria-hidden="true">
              Langkah 0{st.step}
            </span>
            <h3 className="step-item-title">{st.title}</h3>
            <p className="step-item-desc">{st.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
