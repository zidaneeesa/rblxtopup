import React from "react";
import { siteConfig } from "../content/site";
import { Gamepad2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer-container" id="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand-title">
          <Gamepad2 size={20} color="#ff5e2b" aria-hidden="true" />
          <span>{siteConfig.name}</span>
        </div>
        <p className="footer-disclaimer-text">
          {siteConfig.name} adalah penyedia layanan independen dan tidak berafiliasi dengan Roblox Corporation. Roblox, Robux, dan seluruh logo terkait adalah merek dagang milik Roblox Corporation.
        </p>
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
