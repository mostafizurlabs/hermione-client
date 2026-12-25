
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";

export default function JoinButton({ event, disabled }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleJoin = async () => {
    if (!session) {
      router.push("/login");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const { data } = await authClient.token();

      if (!data?.token) {
        setMessage({
          type: "error",
          text: "Please log in again.",
        });
        return;
      }

      const res = await fetch(`${API_URL}/joined-events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify({
          eventId: event._id,
          title: event.title,
          eventType: event.eventType,
          thumbnail: event.thumbnail,
          location: event.location,
          eventDate: event.eventDate,
        }),
      });

      const result = await res.json();

      if (res.ok) {
        setMessage({
          type: "success",
          text: "You joined this event!",
        });

        router.refresh();
      } else {
        setMessage({
          type: "error",
          text: result.message || "Could not join this event.",
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleJoin}
        disabled={loading || disabled}
        className="rounded-md bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {disabled
          ? "Event Ended"
          : loading
          ? "Joining..."
          : "Join Event"}
      </button>

      {!session && !disabled && (
        <p className="mt-2 text-sm text-muted-foreground">
          You need to log in to join this event.
        </p>
      )}

      {message && (
        <p
          className={`mt-3 rounded-md px-4 py-2 text-sm ${
            message.type === "success"
              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200"
              : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200"
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
