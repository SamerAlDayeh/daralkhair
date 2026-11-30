import React from "react";
import {
  Facebook,
  Instagram,
  MessageCircle,
  Send,
  Twitter,
} from "lucide-react";
import { SOCIAL_LINKS } from "../../data/socialLinks";
import { SALES_WHATSAPP_URL } from "../../utils/contact";
import "./FloatingSocialSidebar.css";

const SOCIAL_ICONS = {
  facebook: Facebook,
  x: Twitter,
  instagram: Instagram,
  telegram: Send,
  whatsapp: MessageCircle,
};

export const FloatingSocialSidebar = () => (
  <aside className="floating-social-sidebar" aria-label="حسابات التواصل الاجتماعي">
    {SOCIAL_LINKS.map(({ name, label, tooltip, href }) => {
      const Icon = SOCIAL_ICONS[name];
      const isSalesWhatsApp = name === "whatsapp";
      return (
        <a
          key={name}
          href={isSalesWhatsApp ? SALES_WHATSAPP_URL : href}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-icon-btn ${name}`}
          aria-label={isSalesWhatsApp ? "واتساب طلبات البيع" : label}
        >
          <span className="social-icon">
            <Icon size={19} aria-hidden="true" />
          </span>
          <span className="social-tooltip" aria-hidden="true">
            {isSalesWhatsApp ? "تواصل عبر واتساب" : tooltip}
          </span>
        </a>
      );
    })}
  </aside>
);
