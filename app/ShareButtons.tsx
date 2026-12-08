
"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const invitationText = isAmharic
    ? "በደብረ ብርሃን ቅድስት ሥላሴ ቤተክርስቲያን አምደ ብርሃን ሰንበት ትምህርት ቤት የሚካሄደውን የመስማት ችግር ያለባቸው ማኅበረሰብ 12ኛ ዓመት ክብረ በዓልና የአዲስ የምልክት ቋንቋ ተማሪዎች ምረቃ በዓል በተመለከተ ይህንን ግብዣ ይመልከቱ። ታኅሣሥ 11 ቀን 2019 ዓ.ም።"
    : "You are warmly invited to the 12th Anniversary Celebration of the Deaf Community and the Graduation Ceremony of the new sign language students at Debre Berhan Kidist Selassie Church, Amde Berhan Sunday School. Date: December 20, 2026. Please visit this invitation for more details.";

  const shareText = () => {
    return `${invitationText}\n\n${window.location.href}`;
  };

  const shareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const shareTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(
      window.location.href
    )}&text=${encodeURIComponent(invitationText)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      window.prompt(
        isAmharic ? "የግብዣ ሊንኩን ይቅዱ:" : "Copy your invitation link:",
        window.location.href
      );
    }
  };

  return (
    <section className="share-section" id="share">
      <span className="share-decoration">✦ ✦ ✦</span>

      <h2>
        {isAmharic
          ? "ግብዣውን ለወዳጅ ዘመዶቻችሁ ያጋሩ!"
          : "Share the Invitation With Friends and Family!"}
      </h2>

      <p>
        {isAmharic
          ? "ይህንን የክብረ በዓሉ ግብዣ ለሌሎችም ያድርሱ።"
          : "Help us spread the invitation and share this special celebration with others."}
      </p>

      <div className="share-buttons">
        <button
          type="button"
          className="share-button whatsapp"
          onClick={shareWhatsApp}
        >
          <span>◉</span> WhatsApp
        </button>

        <button
          type="button"
          className="share-button telegram"
          onClick={shareTelegram}
        >
          <span>➤</span> Telegram
        </button>

        <button
          type="button"
          className="share-button copy-link"
          onClick={copyLink}
        >
          <span>▣</span>
          {copied
            ? isAmharic
              ? "ተቀድቷል ✓"
              : "Copied ✓"
            : isAmharic
              ? "ሊንኩን ይቅዱ"
              : "Copy Link"}
        </button>
      </div>
    </section>
  );
}
