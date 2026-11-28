"use client";

import React, { useState } from "react";
import { siteConfig } from "../content/site";
import { ChevronDown } from "lucide-react";

export default function Contact() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="info-module-section" id="faq-section" aria-labelledby="faq-title">
      <div className="section-title-wrap">
        <h2 id="faq-title" className="module-title">
          Pertanyaan Umum (FAQ)
        </h2>
        <span className="order-section-subtitle">
          Informasi penting seputar pengiriman, syarat akun, dan keamanan transaksi
        </span>
      </div>

      <div className="faq-card-list">
        {siteConfig.faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`faq-item-card ${isOpen ? "is-active" : ""}`}
            >
              <button
                type="button"
                className="faq-accordion-trigger"
                onClick={() => toggleFaq(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
              >
                <h3 className="faq-q-title">{faq.question}</h3>
                <ChevronDown
                  size={18}
                  className="faq-chevron-icon"
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={`faq-answer-${idx}`}
                  className="faq-accordion-body"
                  role="region"
                >
                  <p className="faq-answer-text">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
