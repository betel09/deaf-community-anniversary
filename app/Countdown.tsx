
"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export default function Countdown() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // Tahsas 11, 2019 E.C. = December 20, 2026
    // Countdown ends when the event day begins in Ethiopia.
    const eventDate = new Date("2026-12-20T00:00:00+03:00").getTime();

    const updateCountdown = () => {
      const difference = eventDate - Date.now();

      if (difference <= 0) {
        setTimeLeft(null);
        setFinished(true);
        return;
      }

      setFinished(false);

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    {
      label: isAmharic ? "ቀናት" : "Days",
      value: timeLeft?.days ?? 0,
    },
    {
      label: isAmharic ? "ሰዓታት" : "Hours",
      value: timeLeft?.hours ?? 0,
    },
    {
      label: isAmharic ? "ደቂቃዎች" : "Minutes",
      value: timeLeft?.minutes ?? 0,
    },
    {
      label: isAmharic ? "ሰከንዶች" : "Seconds",
      value: timeLeft?.seconds ?? 0,
    },
  ];

  return (
    <section className="countdown-section">
      <span className="countdown-decoration">✦ ✦ ✦</span>

      <p className="countdown-small">
        {isAmharic ? "የልዩ ቀናችን ቆጠራ" : "COUNTDOWN TO OUR SPECIAL DAY"}
      </p>

      <h2>
        {isAmharic
          ? "ቀኑን በጉጉት እንጠብቃለን!"
          : "We Can't Wait to Celebrate With You!"}
      </h2>

      <p className="countdown-date">
        {isAmharic
          ? "ታኅሣሥ 11 ቀን 2019 ዓ.ም"
          : "December 20, 2026"}
      </p>

      {finished ? (
        <h3 className="countdown-finished">
          {isAmharic
            ? "የበዓሉ ቀን ደርሷል! 🎉"
            : "The Celebration Day Has Arrived! 🎉"}
        </h3>
      ) : (
        <div className="countdown-grid">
          {items.map((item) => (
            <div className="countdown-box" key={item.label}>
              <strong>
                {timeLeft === null
                  ? "--"
                  : String(item.value).padStart(2, "0")}
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      )}

      <p className="countdown-note">
        {isAmharic ? "እንዳያመልጥዎ!" : "Don't miss it!"}
      </p>
    </section>
  );
}
