import React from "react";
import { siteConfig } from "../content/site";

export default function Contact() {
  return (
    <section className="info-module-section" id="faq-section" aria-labelledby="faq-title">
      <div className="section-title-wrap">
        <h2 id="faq-title" className="module-title">
          Pertanyaan Umum (FAQ)
        </h2>
      </div>

      <div className="faq-card-list">
        {siteConfig.faqs.map((faq, idx) => (
          <div key={idx} className="faq-item-card">
            <h3 className="faq-q-title">{faq.question}</h3>
            <p className="faq-answer-text">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
