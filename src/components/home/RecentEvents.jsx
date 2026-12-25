
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { API_URL } from "@/lib/api";

const RecentEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/events/upcoming?limit=6`
        );

        if (!response.ok) {
          throw new Error("Failed to load upcoming events.");
        }

        const data = await response.json();

        setEvents(Array.isArray(data) ? data : data.events || []);
      } catch (error) {
        console.error("Recent Events Error:", error);
        setError("Unable to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest">
            Make a Difference
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Recent Upcoming Events
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7">
            Discover upcoming community events and join hands to create
            positive changes in society.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border"
              >
                <div className="h-52 w-full bg-gray-200" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 rounded bg-gray-200" />
                  <div className="h-4 w-1/2 rounded bg-gray-200" />
                  <div className="h-4 w-2/3 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-10 text-center">{error}</p>
        )}

        {/* Empty State */}
        {!loading && !error && events.length === 0 && (
          <p className="py-10 text-center">
            No upcoming events available right now.
          </p>
        )}

        {/* Event Cards */}
        {!loading && !error && events.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event._id}
                className="overflow-hidden rounded-2xl border transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Event Image */}
                <div className="h-52 overflow-hidden">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                {/* Event Information */}
                <div className="flex flex-col p-5">
                  <span className="mb-3 w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {event.eventType}
                  </span>

                  <h3 className="mb-3 line-clamp-1 text-xl font-bold">
                    {event.title}
                  </h3>

                  <div className="mb-2 flex items-center gap-2 text-sm">
                    <MapPin size={17} />
                    <span className="line-clamp-1">
                      {event.location}
                    </span>
                  </div>

                  <div className="mb-5 flex items-center gap-2 text-sm">
                    <CalendarDays size={17} />
                    <span>
                      {formatDate(event.eventDate)}
                    </span>
                  </div>

<Link
  href={`/events/${event._id}`}
  className="mt-auto flex w-full items-center justify-center rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
>
  View Event
</Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View All Events */}
        {!loading && !error && events.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition hover:bg-emerald-600 hover:text-white"
            >
              View All Events
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default RecentEvents;
