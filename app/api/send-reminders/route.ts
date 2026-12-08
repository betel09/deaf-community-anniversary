import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import * as webpush from "web-push";

export async function GET(request: Request) {
  try {
    // Protect this endpoint so only the scheduled job can run it.
    const cronSecret = process.env.CRON_SECRET;

    if (
      !cronSecret ||
      request.headers.get("authorization") !== `Bearer ${cronSecret}`
    ) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const eventDate = new Date(
      "2026-12-20T00:00:00+03:00"
    ).getTime();

    const hoursLeft =
      (eventDate - Date.now()) / (1000 * 60 * 60);

    // Send only when the event is approximately 24 hours away.
    if (hoursLeft < 20 || hoursLeft > 28) {
      return NextResponse.json({
        skipped: true,
        message: "The event is not within the reminder window.",
        hoursLeft,
      });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecret = process.env.SUPABASE_SECRET_KEY;
    const vapidPublicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    const vapidPrivateKey = process.env.VAPID_PRIVATE_KEY;
    const vapidSubject = process.env.VAPID_SUBJECT;

    if (
      !supabaseUrl ||
      !supabaseSecret ||
      !vapidPublicKey ||
      !vapidPrivateKey ||
      !vapidSubject
    ) {
      return NextResponse.json(
        { error: "Server configuration is missing" },
        { status: 500 }
      );
    }

    const supabase = createClient(
      supabaseUrl,
      supabaseSecret
    );

    webpush.setVapidDetails(
      vapidSubject,
      vapidPublicKey,
      vapidPrivateKey
    );

    const { data: subscriptions, error } = await supabase
      .from("event_push_subscriptions")
      .select("id, subscription, language")
      .is("reminder_sent_at", null);

    if (error) {
      throw error;
    }

    let sent = 0;
    let failed = 0;

    for (const item of subscriptions ?? []) {
      const isEnglish = item.language === "en";

      const notification = {
        title: isEnglish
          ? "Our Celebration Is Tomorrow! 🎉"
          : "በዓላችን ነገ ነው! 🎉",
        body: isEnglish
          ? "Join us tomorrow for the Deaf Community anniversary and graduation celebration."
          : "የልዩ ፍላጎት ማህበረሰብ አመታዊ በዓልና የምረቃ ሥነ-ሥርዓት ነገ ይካሄዳል። እንዳያመልጥዎ!",
        url: "/",
      };

      try {
        await webpush.sendNotification(
          item.subscription,
          JSON.stringify(notification)
        );

        const { error: updateError } = await supabase
          .from("event_push_subscriptions")
          .update({
            reminder_sent_at: new Date().toISOString(),
          })
          .eq("id", item.id);

        if (updateError) {
          console.error("Could not mark reminder as sent:", updateError);
        }

        sent++;
      } catch (pushError: unknown) {
        failed++;
        console.error("Push notification failed:", pushError);

        const statusCode = (
          pushError as { statusCode?: number }
        )?.statusCode;

        // Remove subscriptions that are no longer valid.
        if (statusCode === 404 || statusCode === 410) {
          await supabase
            .from("event_push_subscriptions")
            .delete()
            .eq("id", item.id);
        }
      }
    }

    return NextResponse.json({
      success: true,
      sent,
      failed,
      total: subscriptions?.length ?? 0,
    });
  } catch (error) {
    console.error("Reminder sender error:", error);

    return NextResponse.json(
      { error: "Could not send reminders" },
      { status: 500 }
    );
  }
}