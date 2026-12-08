
"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  return (
    <footer className="site-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <Image
            src="/church-logo.webp"
            alt="Debre Berhan Kidist Selassie Church"
            width={85}
            height={85}
            className="footer-logo"
          />

          <h2>
            {isAmharic
              ? "የደብረ ብርሃን ቅድስት ሥላሴ ቤተክርስቲያን አምደ ብርሃን ሰንበት ትምህርት ቤት"
              : "Debre Berhan Kidist Selassie Church Amde Berhan Sunday School"}
          </h2>

          <p>
            {isAmharic
              ? "የልዩ ፍላጓት ክፍል 12ኛ ዓመት ምስረታ የክብረ በዓልና የአዲስ የምልክት ቋንቋ ተማሪዎች ምረቃ"
              : "12th Anniversary Celebration of the Deaf Community and Graduation of New Sign Language Students"}
          </p>
        </div>

        <div className="footer-links">
          <h3>
            {isAmharic ? "ፈጣን ማገናኛዎች" : "Quick Links"}
          </h3>

          <a href="#home">{isAmharic ? "መነሻ" : "Home"}</a>
          <a href="#invitation">{isAmharic ? "ስለ በዓሉ" : "About"}</a>
          <a href="#highlights">
            {isAmharic ? "የበዓሉ መርሐ ግብሮች" : "Event Programs"}
          </a>
          <a href="#location">
            {isAmharic ? "የበዓሉ ቦታ" : "Event Location"}
          </a>
          <a href="#share">
            {isAmharic ? "ግብዣ አጋራ" : "Share Invitation"}
          </a>
        </div>

        <div className="footer-event">
          <h3>
            {isAmharic ? "የበዓሉ መረጃ" : "Event Information"}
          </h3>

          <p>
            📅 {isAmharic
              ? "ታኅሣሥ 11 ቀን 2019 ዓ.ም"
              : "December 20, 2026"}
          </p>

          <p>
            📍 {isAmharic
              ? "ደብረ ብርሃን፣ ኢትዮጵያ"
              : "Debre Berhan, Ethiopia"}
          </p>

          <a href="#location">
            {isAmharic ? "ቦታውን ይመልከቱ →" : "View Location →"}
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          {isAmharic
            ? "እንኳን ወደ ክብረ በዓላችን በደህና መጡ!"
            : "Welcome to Our Anniversary Celebration!"}
        </p>

        <div className="footer-divider" />

        <small>
          {isAmharic
            ? "© 2019 ዓ.ም | መልካም የክብረ በዓል ቀን!"
            : "© 2026 | Happy Anniversary Celebration!"}
        </small>
      </div>
    </footer>
  );
}
