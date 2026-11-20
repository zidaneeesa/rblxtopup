import React from "react";
import { siteConfig } from "../content/site";

export default function Footer() {
  return (
    <footer className="footer-container" id="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand-title">
          <svg viewBox="0 0 32 32" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g transform="translate(16 16) rotate(-15) translate(-16 -16)">
              <rect x="4" y="4" width="24" height="24" rx="4.5" fill="var(--accent-blue)" />
              <rect x="11.5" y="11.5" width="9" height="9" rx="2" fill="var(--bg-card)" />
            </g>
          </svg>
          <span>ROBUX VIA USERNAME by {siteConfig.name}</span>
        </div>
        <p className="footer-disclaimer-text">
          {siteConfig.name} adalah penyedia layanan independen dan tidak berafiliasi resmi dengan Roblox Corporation. Roblox, Robux, dan seluruh logo terkait adalah merek dagang milik Roblox Corporation.
        </p>
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} {siteConfig.name} &bull; WhatsApp: {siteConfig.adminWhatsApp}. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
