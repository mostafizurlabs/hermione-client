
"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { CalendarDays, MapPin } from "lucide-react";
import { API_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function JoinedEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJoinedEvents = async () => {
      try {
        const { data: tokenData, error } = await authClient.token();

        if (error || !tokenData?.token) {
          toast.error("Please login to view your joined events.");
          return;
        }

        const response = await fetch(`${API_URL}/joined-events`, {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to load joined events."
          );
        }

        setEvents(
  result.sort(
    (a, b) => new Date(a.eventDate) - new Date(b.eventDate)
  )
);
      } catch (error) {
        toast.error(error.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchJoinedEvents();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center text-muted-foreground">
        Loading your joined events...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Joined Events</h1>
        <p className="mt-2 text-muted-foreground">
          Here are the community events you have joined.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="rounded-2xl border bg-card p-10 text-center">
          <h2 className="text-xl font-semibold">No Joined Events</h2>
          <p className="mt-2 text-muted-foreground">
            You have not joined any events yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.eventId}
              className="overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <img
                src={event.thumbnail}
                alt={event.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">
                <span className="text-xs font-semibold text-emerald-600">
                  {event.eventType}
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  {event.title}
                </h2>

                <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin size={17} />
                    {event.location}
                  </p>

                  <p className="flex items-center gap-2">
                    <CalendarDays size={17} />
                    {event.eventDate}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
