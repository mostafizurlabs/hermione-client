
"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, ImageOff } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function EventCard({ event }) {
  const [imageError, setImageError] = useState(false);

  const date = new Date(event.eventDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Event Image */}
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-muted">
        {event.thumbnail && !imageError ? (
          <img
            src={event.thumbnail}
            alt={event.title}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff className="h-10 w-10" />
            <span className="text-xs">Image unavailable</span>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium text-white">
          {event.eventType}
        </span>
      </div>

      {/* Event Information */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-semibold">
          {event.title}
        </h3>

        {event.description && (
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {event.description}
          </p>
        )}

        <Link
          href={`/events/${event._id}`}
          className={
            buttonVariants({ variant: "default" }) +
            " mt-4 w-full rounded-full bg-emerald-600 text-white hover:bg-emerald-700 md:hidden"
          }
        >
          View Event
        </Link>

        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="line-clamp-1">{event.location}</span>
          </p>

          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-emerald-600" />
            {date}
          </p>
        </div>

        <Link
          href={`/events/${event._id}`}
          className={
            buttonVariants({ variant: "default" }) +
            " mt-auto hidden w-full rounded-full bg-emerald-600 text-white hover:bg-emerald-700 md:flex"
          }
        >
          View Event
        </Link>
      </div>
    </div>
  );
}

