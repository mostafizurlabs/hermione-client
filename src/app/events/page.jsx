
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowLeft } from "lucide-react";
import { toast } from "react-hot-toast";
import { API_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function EventDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`${API_URL}/events/${id}`, {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load event.");
        }

        setEvent(result);
      } catch (error) {
        toast.error(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEvent();
    }
  }, [id]);

  const handleJoinEvent = async () => {
    try {
      setJoining(true);

      const { data: tokenData, error } = await authClient.token();

      if (error || !tokenData?.token) {
        toast.error("Please login to join this event.");
        router.push("/login");
        return;
      }

      const response = await fetch(`${API_URL}/joined-events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({
          eventId: event._id,
        }),
      });

      const result = await response.json();

      if (response.status === 409) {
        toast.error("You have already joined this event.");
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Failed to join event.");
      }

      toast.success("You joined the event successfully!");
      router.push("/dashboard/joined-events");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Loading event details...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Event Not Found</h2>
        <Link
          href="/upcoming-events"
          className="mt-5 inline-block text-emerald-600 underline"
        >
          Back to Upcoming Events
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href="/upcoming-events"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:underline"
      >
        <ArrowLeft size={18} />
        Back to Upcoming Events
      </Link>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <img
          src={event.thumbnail}
          alt={event.title}
          className="h-64 w-full object-cover sm:h-96"
        />

        <div className="p-6 sm:p-8">
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
            {event.eventType}
          </span>

          <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
            {event.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-5 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin size={18} />
              {event.location}
            </p>

            <p className="flex items-center gap-2">
              <CalendarDays size={18} />
              {event.eventDate}
            </p>
          </div>

          <div className="my-8 border-t" />

          <h2 className="mb-3 text-xl font-bold">About This Event</h2>

          <p className="whitespace-pre-line leading-8 text-muted-foreground">
            {event.description}
          </p>

          <button
            onClick={handleJoinEvent}
            disabled={joining}
            className="mt-8 w-full rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {joining ? "Joining..." : "Join This Event"}
          </button>
        </div>
      </div>
    </section>
  );
}
