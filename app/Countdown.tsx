
"use client";

import { useEffect, useState, useRef } from "react";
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
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reminderActive, setReminderActive] = useState(false);

  const audioRef = useRef<AudioContext | null>(null);
  const playedRef = useRef(false);

  const playReminderSound = () => {
    try {
      const audio = audioRef.current;
      if (!audio) return;

      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.frequency.value = 880;
      gain.gain.value = 0.25;

      oscillator.start();

      gain.gain.setValueAtTime(0.25, audio.currentTime);
      gain.gain.setValueAtTime(0, audio.currentTime + 0.5);

      oscillator.stop(audio.currentTime + 0.5);
    } catch (error) {
      console.error("Reminder sound error:", error);
    }
  };

  const enableSound = async () => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }).webkitAudioContext;

      if (!AudioContextClass) return;

      if (!audioRef.current) {
        audioRef.current = new AudioContextClass();
      }

      await audioRef.current.resume();
      setSoundEnabled(true);

      if (reminderActive && !playedRef.current) {
        playedRef.current = true;
        playReminderSound();
      }
    } catch (error) {
      console.error("Could not enable reminder sound:", error);
    }
  };

  useEffect(() => {
    // Event begins at midnight in Ethiopia.
    const eventDate = new Date(
      "2026-12-20T00:00:00+03:00"
    ).getTime();

    const updateCountdown = () => {
      const difference = eventDate - Date.now();

      if (difference <= 0) {
        setTimeLeft(null);
        setFinished(true);
        setReminderActive(false);
        return;
      }

      setFinished(false);

      const isWithinOneDay =
        difference <= 24 * 60 * 60 * 1000;

      setReminderActive(isWithinOneDay);

      if (
        isWithinOneDay &&
        soundEnabled &&
        !playedRef.current
      ) {
        playedRef.current = true;
        playReminderSound();
      }

      setTimeLeft({
        days: Math.floor(
          difference / (1000 * 60 * 60 * 24)
        ),
        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [soundEnabled]);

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
        {isAmharic
          ? "የልዩ ቀናችን ቆጠራ"
          : "COUNTDOWN TO OUR SPECIAL DAY"}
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

      {reminderActive && (
        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          {isAmharic
            ? "🎉 የበዓሉ ቀን 24 ሰዓት ብቻ ቀርቶታል!"
            : "🎉 Only 24 hours until our celebration!"}
        </p>
      )}

      {!finished && (
        <button
          type="button"
          onClick={enableSound}
          style={{
            marginTop: "15px",
            padding: "12px 22px",
            borderRadius: "25px",
            border: "1px solid #d4af37",
            cursor: "pointer",
            background: "#123b70",
            color: "white",
            fontWeight: "bold",
          }}
        >
          {soundEnabled
            ? isAmharic
              ? "✓ የድምፅ ማስታወሻ ተከፍቷል"
              : "✓ Reminder Sound Enabled"
            : isAmharic
              ? "🔔 የድምፅ ማስታወሻ አንቃ"
              : "🔔 Enable Reminder Sound"}
        </button>
      )}

      <p className="countdown-note">
        {isAmharic ? "እንዳያመልጥዎ!" : "Don't miss it!"}
      </p>
    </section>
  );
}
