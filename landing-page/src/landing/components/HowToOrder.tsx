import React from "react";
import { siteConfig } from "../content/site";
import { BookOpen } from "lucide-react";

export default function HowToOrder() {
  return (
    <section className="info-module-section" id="how-to-order" aria-labelledby="steps-title">
      <div className="section-title-wrap">
        <h2 id="steps-title" className="module-title">
          <BookOpen size={20} className="title-icon" aria-hidden="true" />
          Panduan Order Robux via Username
        </h2>
        <span className="order-section-subtitle">
          3 langkah mudah menyelesaikan pesanan Robux langsung ke Admin woksss
        </span>
      </div>

      <div className="steps-card-grid">
        {siteConfig.steps.map((st) => (
          <div key={st.step} className="step-item-box">
            <div className="step-badge-num" aria-hidden="true">
              0{st.step}
            </div>
            <h3 className="step-item-title">{st.title}</h3>
            <p className="step-item-desc">{st.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
