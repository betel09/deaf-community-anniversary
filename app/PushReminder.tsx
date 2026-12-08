
"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageContext";

function decodeVapidKey(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);
  const output = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; i++) {
    output[i] = rawData.charCodeAt(i);
  }

  return output;
}

export default function PushReminder() {
  const { language } = useLanguage();
  const isAmharic = language === "am";

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function subscribeToReminders() {
    setLoading(true);
    setStatus("");

    try {
      if (
        !("serviceWorker" in navigator) ||
        !("PushManager" in window) ||
        !("Notification" in window)
      ) {
        throw new Error(
          isAmharic
            ? "ይህ አሳሽ ማሳወቂያን አይደግፍም።"
            : "Your browser does not support push notifications."
        );
      }

      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

      if (!publicKey) {
        throw new Error("Notification configuration is missing.");
      }

      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        throw new Error(
          isAmharic
            ? "ማሳወቂያ ለመቀበል ፈቃድ ያስፈልጋል።"
            : "Please allow notifications in your browser."
        );
      }

      const registration =
        await navigator.serviceWorker.register("/sw.js");

      let subscription =
        await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: decodeVapidKey(publicKey) as BufferSource,
        });
      }

      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subscription: subscription.toJSON(),
          language,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not save your reminder subscription.");
      }

      setStatus(
        isAmharic
          ? "ተመዝግበዋል! የበዓሉን ማስታወሻ ይደርስዎታል።"
          : "You're subscribed! We'll remind you about the celebration."
      );
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ textAlign: "center", margin: "25px auto" }}>
      <button
        type="button"
        onClick={subscribeToReminders}
        disabled={loading}
        style={{
          padding: "13px 24px",
          borderRadius: "28px",
          border: "1px solid #d4af37",
          background: "#123b70",
          color: "#fff",
          fontWeight: "bold",
          cursor: loading ? "wait" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading
          ? isAmharic
            ? "በመመዝገብ ላይ..."
            : "Subscribing..."
          : isAmharic
            ? "🔔 የበዓሉን ማስታወሻ ተቀበል"
            : "🔔 Remind Me About the Event"}
      </button>

      {status && (
        <p role="status" style={{ marginTop: "12px" }}>
          {status}
        </p>
      )}
    </div>
  );
}
