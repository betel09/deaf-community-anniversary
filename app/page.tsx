
"use client";

import Image from "next/image";
import Countdown from "./Countdown";
import ShareButtons from "./ShareButtons";
import Navbar from "./Navbar";
import Highlights from "./Highlights";
import Footer from "./Footer";
import { useLanguage } from "./LanguageContext";
import PushReminder from "./PushReminder";

export default function Home() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const destination =
    "https://www.google.com/maps/dir/?api=1&destination=MGHM%2BR2W%2C+Debre+Birhan%2C+Ethiopia";

  return (
    <main>
      <section className="hero" id="home">
        <div className="gold-circle circle-one" />
        <div className="gold-circle circle-two" />

        <Navbar />

        <div className="hero-content">
          <div className="logo-container">
            <Image
              src="/church-logo.webp"
              alt="Church Logo"
              width={190}
              height={190}
              priority
              className="main-logo"
            />
          </div>

          <p className="welcome">
            {isAmharic
              ? "በእግዚአብሔር ፈቃድና እገዛ"
              : "By the Will and Help of God"}
          </p>

          <h1>
            {isAmharic ? (
              <>
                12ኛ ዓመት
                <br />
                የደብረ ብርሃን ቅድስት ሥላሴ ቤተክርስቲያን
                <br />
                አምደ ብርሃን ሰንበት ትምህርት ቤት
                <br />
                የልዩ ፍላጎት(የመሰማት የተሳናቸው)
                <br />
                የምስረታ ክብረ በዓል እና
                <br />
                የምረቃ ሥነ ሥርዓት
              </>
            ) : (
              <>
                12th Anniversary
                <br />
                Debre Berhan Kidist Selassie Church
                <br />
                Amde Berhan Sunday School
                <br />
                Deaf Community
                <br />
                Anniversary Celebration
                <br />
                and Graduation Ceremony
              </>
            )}
          </h1>

          <div className="gold-line" />

          <p className="subtitle">
            {isAmharic ? (
              <>
                የልዩ ፍላጎት
                <br />
                12ኛ ዓመት የክብረ በዓል
              </>
            ) : (
              <>
                Celebrating 12 Years of the Deaf Community
                <br />
                A Journey of Unity, Faith, and Achievement
              </>
            )}
          </p>

          <p className="graduation">
            {isAmharic
              ? "እንዲሁም አዲስ የምልክት ቋንቋ ተማሪዎች ምረቃ"
              : "And Graduation of New Sign Language Students"}
          </p>

          <div className="event-date">
            <span>
              {isAmharic ? "የበዓሉ ቀን" : "EVENT DATE"}
            </span>
            <strong>
              {isAmharic
                ? "ታኅሣሥ 11 ቀን 2019 ዓ.ም"
                : "December 20, 2026"}
            </strong>
          </div>

          <a href="#invitation" className="primary-button">
            {isAmharic
              ? "የግብዣ ዝርዝር ይመልከቱ ↓"
              : "View Invitation Details ↓"}
          </a>
        </div>
      </section>

      <Countdown />

      <PushReminder />


      <section className="invitation-section" id="invitation">
        <div className="section-heading">
          <span>
            {isAmharic
              ? "✦ በክብር እንጋብዛለን ✦"
              : "✦ YOU ARE CORDIALLY INVITED ✦"}
          </span>

          <h2>
            {isAmharic ? "የግብዣ መልእክት" : "Invitation Message"}
          </h2>

          <div className="gold-line" />
        </div>

        <p className="invitation-text">
          {isAmharic
            ? "የደብረ ብርሃን ቅድስት ሥላሴ ቤተክርስቲያን አምደ ብርሃን ሰንበት ትምህርት ቤት የልዩ ፍላጎት 12ኛ ዓመት የክብረ በዓልና የአዲስ የምልክት ቋንቋ ተማሪዎች የምረቃ ሥነ ሥርዓት በዓል ላይ እንዲገኙ በአክብሮት ይጋብዛሉ።"
            : "Debre Berhan Kidist Selassie Church, Amde Berhan Sunday School, warmly invites you to celebrate the 12th anniversary of the Deaf Community and attend the graduation ceremony of the new sign language students. Join us for this special day of faith, unity, celebration, and achievement."}
        </p>
      </section>

      <Highlights />

      <section className="location-section" id="location">
        <span className="location-label">
          📍 {isAmharic ? "የበዓሉ ቦታ" : "EVENT LOCATION"}
        </span>

        <h2>
          {isAmharic
            ? "ደብረ ብርሃን ቅድስት ሥላሴ ቤተክርስቲያን"
            : "Debre Berhan Kidist Selassie Church"}
        </h2>

        <p>
          {isAmharic
            ? "አምደ ብርሃን ሰንበት ትምህርት ቤት አዳራሽ"
            : "Amde Berhan Sunday School Hall"}
        </p>

        <p>
          {isAmharic
            ? "ደብረ ብርሃን፣ ኢትዮጵያ"
            : "Debre Berhan, Ethiopia"}
        </p>

        <div className="venue-photo">
          <div className="venue-photo-overlay">
            <span>
              {isAmharic ? "የበዓላችን ቦታ" : "OUR CELEBRATION VENUE"}
            </span>
            <h3>Debre Berhan Kedest Selassie Church</h3>
            <p>Amde Berhan Senbet Temhrt Bet</p>
          </div>
        </div>

        <div className="map-container">
          <iframe
            src="https://www.google.com/maps?q=MGHM%2BR2W%2C+Debre+Birhan%2C+Ethiopia&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            title="Debre Berhan Kidist Selassie Church Map"
          />
        </div>

        <a
          href={destination}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button"
        >
          📍{" "}
          {isAmharic
            ? "ከአሁኑ ቦታዬ አቅጣጫ ያግኙ"
            : "Get Directions to the Venue"}
        </a>
      </section>

      <ShareButtons />

      <Footer />
    </main>
  );
}
