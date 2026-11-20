import React from "react";
import { siteConfig } from "../content/site";
import { ShieldCheck, Lock, MessageCircle, QrCode, Award } from "lucide-react";

export default function Features() {
  const iconMap: Record<string, React.ReactNode> = {
    Lock: <Lock size={22} color="#2563eb" aria-hidden="true" />,
    ShieldCheck: <ShieldCheck size={22} color="#2563eb" aria-hidden="true" />,
    QrCode: <QrCode size={22} color="#2563eb" aria-hidden="true" />,
    MessageCircle: <MessageCircle size={22} color="#2563eb" aria-hidden="true" />,
  };

  return (
    <section className="info-module-section" id="features-section" aria-labelledby="features-title">
      <div className="section-title-wrap">
        <h2 id="features-title" className="module-title">
          <Award size={20} className="title-icon" aria-hidden="true" />
          Keunggulan Layanan by woksss
        </h2>
      </div>

      <div className="features-card-grid">
        {siteConfig.features.map((feat) => (
          <div key={feat.id} className="feature-item-box">
            <div className="feature-icon-bubble">
              {iconMap[feat.iconName] || <ShieldCheck size={22} color="#2563eb" aria-hidden="true" />}
            </div>
            <div className="feature-text-wrap">
              <h3 className="feature-item-title">{feat.title}</h3>
              <p className="feature-item-desc">{feat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
