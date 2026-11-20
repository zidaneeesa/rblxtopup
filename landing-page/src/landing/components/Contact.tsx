import React from "react";
import { siteConfig } from "../content/site";
import { HelpCircle, MessageSquare, Headphones } from "lucide-react";

export default function Contact() {
  const consultUrl = `https://wa.me/${siteConfig.adminWhatsApp}?text=${encodeURIComponent(
    "Halo Admin woksss, saya ingin bertanya mengenai pemesanan Robux via Username."
  )}`;

  return (
    <section className="info-module-section" id="faq-section" aria-labelledby="faq-title">
      <div className="section-title-wrap">
        <h2 id="faq-title" className="module-title">
          <HelpCircle size={20} className="title-icon" aria-hidden="true" />
          Pertanyaan Umum (FAQ)
        </h2>
      </div>

      <div className="faq-card-list">
        {siteConfig.faqs.map((faq, idx) => (
          <div key={idx} className="faq-item-card">
            <div className="faq-question-row">
              <span className="faq-q-mark">Q</span>
              <h3 className="faq-q-title">{faq.question}</h3>
            </div>
            <p className="faq-answer-text">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="support-banner-box" id="contact-banner">
        <div className="support-left">
          <div className="support-icon-circle">
            <Headphones size={22} color="#ffffff" aria-hidden="true" />
          </div>
          <div>
            <h3 className="support-title">Butuh Bantuan Langsung?</h3>
            <p className="support-sub">
              Admin {siteConfig.adminDisplayName} siap melayani Anda di WhatsApp ({siteConfig.adminWhatsApp})
            </p>
          </div>
        </div>
        <a
          href={consultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-chat-admin-wa"
        >
          <MessageSquare size={17} aria-hidden="true" />
          <span>Chat WhatsApp Admin</span>
        </a>
      </div>
    </section>
  );
}
