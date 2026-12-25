
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import { API_URL } from "@/lib/api";
import JoinButton from "@/components/events/JoinButton";

async function getEvent(id) {
  try {
    const res = await fetch(`${API_URL}/events/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    return await res.json();
  } catch {
    return null;
  }
}

async function EventDetails({ params }) {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event || !event._id) {
    notFound();
  }

  const eventDate = new Date(`${event.eventDate}T00:00:00`);

  const formattedDate = eventDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const eventDay = new Date(`${event.eventDate}T00:00:00`);
  eventDay.setHours(0, 0, 0, 0);

  const isPast = eventDay < today;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#131213]">
      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <Link
          href="/upcoming-events"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-300"
        >
          <ArrowLeft size={17} />
          Back to Upcoming Events
        </Link>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-[#131213]">

          {/* Event Image */}
          <div className="h-[260px] sm:h-[340px] md:h-[420px]">
            <img
              src={event.thumbnail || "/placeholder-event.jpg"}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Event Information */}
          <div className="p-6 md:p-10">

            {/* Title, Description and Join Button */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">

              {/* Join Event Button */}
              <div className="order-1 flex flex-col items-end justify-start md:order-2 md:col-span-1">
                <JoinButton event={event} disabled={isPast} />

                {isPast && (
                  <p className="mt-3 text-right text-sm text-red-600">
                    This event has already passed.
                  </p>
                )}
              </div>

              {/* Event Title and Description */}
              <div className="order-2 md:order-1 md:col-span-3">
                <h1 className="text-2xl font-bold text-emerald-800 md:text-3xl dark:text-emerald-400">
                  Event Title: {event.title}
                </h1>

                <p className="mt-4 whitespace-pre-line text-base leading-7 text-gray-600 dark:text-gray-300">
                  {event.description}
                </p>
              </div>

            </div>

            {/* Date and Location */}
            <div className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">

              {/* Event Date */}
              <div className="flex items-center gap-4 rounded-lg bg-emerald-50 p-5 dark:bg-emerald-950/40">
                <div className="rounded-lg bg-white p-3 text-emerald-700 shadow-sm dark:bg-gray-800">
                  <CalendarDays size={25} />
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Date & Time
                  </p>

                  <p className="font-semibold text-gray-800 dark:text-white">
                    {formattedDate}
                  </p>
                </div>
              </div>

              {/* Event Location */}
              <div className="flex items-center gap-4 rounded-lg bg-emerald-50 p-5 dark:bg-emerald-950/40">
                <div className="rounded-lg bg-white p-3 text-emerald-700 shadow-sm dark:bg-gray-800">
                  <MapPin size={25} />
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Location
                  </p>

                  <p className="font-semibold text-gray-800 dark:text-white">
                    {event.location}
                  </p>
                </div>
              </div>

            </div>

            {/* Volunteer Guidelines */}
            <div className="mt-10 border-t border-gray-100 pt-8 dark:border-gray-800">
              <h2 className="text-lg font-bold text-emerald-800 dark:text-emerald-400">
                Volunteer Guidelines
              </h2>

              <ul className="mt-4 space-y-3 text-sm text-gray-600 dark:text-gray-300">

                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  Please arrive 15 minutes before the scheduled event.
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  Wear comfortable clothing suitable for the event.
                </li>

                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  Follow the event organizer&apos;s instructions and cooperate with other volunteers.
                </li>

              </ul>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

export default function EventDetailsPage({ params }) {
  return (
    <Suspense
      fallback={
        <p className="py-20 text-center text-gray-500">
          Loading event details...
        </p>
      }
    >
      <EventDetails params={params} />
    </Suspense>
  );
}
