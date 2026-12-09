import React from "react";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { SOCIAL_LINKS } from "../../data/socialLinks";
import { SALES_WHATSAPP_URL } from "../../utils/contact";
import "./Footer.css";

const SOCIAL_ICONS = {
  facebook: Facebook,
  x: Twitter,
  instagram: Instagram,
  telegram: Send,
  whatsapp: MessageCircle,
};

export const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-main-content">
        <div className="footer-grid">
          {/* Col 1: Brand & About */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <img
                src="/logo.webp"
                alt="شعار دار الخير للنشر والتوزيع"
                className="footer-logo"
              />
            </div>
            <p className="footer-about-text font-arabic">
              دار نشر تأسست في إسطنبول عام 2015م، تُعنى بنشر التراث الإسلامي في
              مجالات التفسير والحديث والفقه واللغة والأدب، تحت شعار: «تراثنا
              مجد أمتنا».
            </p>
            <div className="footer-blessing font-arabic">
              "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ
              لَهُ طَرِيقًا إِلَى الْجَنَّةِ"
            </div>
          </div>

          <div className="footer-col branch-addresses-col">
            <h4 className="footer-heading font-arabic">عناوين فروع الدار</h4>
            <ul className="footer-branch-list font-arabic">
              <li className="footer-branch-card">
                <MapPin size={18} className="contact-icon" />
                <div>
                  <strong>فرع القاهرة</strong>
                  <span>خلف الجامع الأزهر، 5 شارع الدرديري، القاهرة.</span>
                  <a
                    className="footer-branch-map-link"
                    href="https://maps.app.goo.gl/Xw8nVWPjio7nUmyWA"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={15} aria-hidden="true" />
                    <span>عرض الموقع على الخريطة</span>
                  </a>
                </div>
              </li>
              <li className="footer-branch-card">
                <MapPin size={18} className="contact-icon" />
                <div>
                  <strong>فرع بيروت</strong>
                  <span>فردان، لبنان.</span>
                  <a
                    className="footer-branch-map-link"
                    href="https://maps.app.goo.gl/HLtmJKd4isPCMSZR9"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={15} aria-hidden="true" />
                    <span>عرض الموقع على الخريطة</span>
                  </a>
                </div>
              </li>
              <li className="footer-branch-card">
                <MapPin size={18} className="contact-icon" />
                <div>
                  <strong>فرع دمشق</strong>
                  <span>الحلبوني، سوريا.</span>
                  <a
                    className="footer-branch-map-link"
                    href="https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D8%AD%D9%84%D8%A8%D9%88%D9%86%D9%8A%2C%20%D8%AF%D9%85%D8%B4%D9%82%2C%20%D8%B3%D9%88%D8%B1%D9%8A%D8%A7"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MapPin size={15} aria-hidden="true" />
                    <span>عرض الموقع على الخريطة</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h4 className="footer-heading font-arabic">
              أرقام التواصل والبريد الإلكتروني
            </h4>
            <ul className="footer-contact-list font-arabic">
              <li className="footer-contact-group">
                <strong>القاهرة</strong>
                <div className="footer-contact-methods">
                  <a href="tel:0225122742">
                    <Phone size={15} aria-hidden="true" />
                    <bdi dir="ltr">0225122742</bdi>
                  </a>
                  <a
                    href={SALES_WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <bdi dir="ltr">01068551788</bdi>
                  </a>
                </div>
              </li>
              <li className="footer-contact-group">
                <strong>بيروت</strong>
                <div className="footer-contact-methods">
                  <a href="tel:+9611865697">
                    <Phone size={15} aria-hidden="true" />
                    <bdi dir="ltr">009611865697</bdi>
                  </a>
                  <a
                    href="https://wa.me/96181129752"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <bdi dir="ltr">0096181129752</bdi>
                  </a>
                </div>
              </li>
              <li className="footer-contact-group">
                <strong>دمشق</strong>
                <div className="footer-contact-methods">
                  <a href="tel:2238135">
                    <Phone size={15} aria-hidden="true" />
                    <bdi dir="ltr">2238135</bdi>
                  </a>
                  <a href="tel:0955484912">
                    <Phone size={15} aria-hidden="true" />
                    <bdi dir="ltr">0955484912</bdi>
                  </a>
                </div>
              </li>
              <li className="footer-email-contact">
                <Mail size={16} className="contact-icon" aria-hidden="true" />
                <a href="mailto:darulhayrnashron@gmail.com">
                  darulhayrnashron@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="copyright-text font-arabic">
            © {new Date().getFullYear()} دار الخير للنشر والتوزيع. جميع الحقوق
            محفوظة.
          </div>
          <div className="footer-socials font-arabic">
            {SOCIAL_LINKS.map(({ name, label, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`حساب دار الخير على ${label}`}
                title={label}
                className={`footer-social-link ${name}`}
              >
                {React.createElement(SOCIAL_ICONS[name], {
                  size: 19,
                  "aria-hidden": true,
                })}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
