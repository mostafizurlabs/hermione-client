
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Tag,
  Search,
  Filter,
} from "lucide-react";
import { API_URL } from "@/lib/api";

const categoryOptions = [
  { label: "All", value: "All" },
  { label: "Donation", value: "Clothes Donation" },
  { label: "Cleanup", value: "Cleanup Drive" },
  { label: "Plantation", value: "Tree Plantation" },
  { label: "Winter Relief", value: "Winter Relief" },
  { label: "Food Drive", value: "Food Distribution" },
  { label: "Health Camp", value: "Medical Camp" },
  { label: "Education", value: "Education Support" },
  { label: "Blood Donation", value: "Blood Donation" },
  { label: "Awareness", value: "Community Awareness" },
  { label: "Disaster Relief", value: "Disaster Relief" },
  { label: "Volunteer Training", value: "Volunteer Training" },
  { label: "Other", value: "Other" },
];

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch Upcoming Events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/events`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await response.json();

        const eventList = Array.isArray(data)
          ? data
          : Array.isArray(data.events)
            ? data.events
            : [];

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcomingEvents = eventList.filter((event) => {
          const eventDate = new Date(`${event.eventDate}T00:00:00`);

          return (
            !Number.isNaN(eventDate.getTime()) &&
            eventDate >= today
          );
        });

        setEvents(upcomingEvents);
        setFilteredEvents(upcomingEvents);
      } catch (err) {
        console.error("Upcoming Events Error:", err);
        setError("Unable to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Category Filter and Search
  useEffect(() => {
    if (loading || error) return;

    setFilterLoading(true);

    const timer = setTimeout(() => {
      let result = [...events];

      // Category Filter
      if (selectedCategory !== "All") {
        result = result.filter(
          (event) => event.eventType === selectedCategory
        );
      }

      // Search Filter
      if (search.trim()) {
        const searchText = search.trim().toLowerCase();

        result = result.filter((event) => {
          return (
            event.title?.toLowerCase().includes(searchText) ||
            event.location?.toLowerCase().includes(searchText) ||
            event.description?.toLowerCase().includes(searchText) ||
            event.eventType?.toLowerCase().includes(searchText)
          );
        });
      }

      setFilteredEvents(result);
      setFilterLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, selectedCategory, events, loading, error]);

  // Loading Spinner
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="flex flex-col items-center gap-4">
          <div
            className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"
            role="status"
            aria-label="Loading"
          />

          <p className="text-sm font-medium text-muted-foreground">
            Loading upcoming events...
          </p>
        </div>
      </main>
    );
  }

  // Error Message
  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <p className="text-center text-red-600">{error}</p>
      </main>
    );
  }

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearch("");
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">
          <p className="text-base font-semibold text-emerald-600">
            Upcoming Events
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Find an Event Near You
          </h1>

          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Discover events and join us in making a difference.
          </p>
        </div>

        {/* Category Filter and Search */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-6">

          {/* Category Buttons */}
          <div className="flex flex-1 flex-wrap items-center gap-2">
            {categoryOptions.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setSelectedCategory(category.value)}
                aria-pressed={selectedCategory === category.value}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                  selectedCategory === category.value
                    ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full shrink-0 lg:w-64">
            <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events or areas..."
              aria-label="Search events or areas"
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Events Count */}
        {!filterLoading && (
          <p className="mb-5 text-sm text-muted-foreground">
            Showing {filteredEvents.length} upcoming events
          </p>
        )}

        {/* Loading / Empty State / Events */}
        {filterLoading ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center gap-4">
            <div
              className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"
              role="status"
              aria-label="Loading events"
            />

            <p className="text-sm font-medium text-muted-foreground">
              Loading events...
            </p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-10 text-center dark:border-gray-700 dark:bg-[#131213]">

            {/* Filter Icon */}
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-300">
              <Filter size={22} />
            </div>

            {/* Empty State Heading */}
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              No Upcoming Events Found
            </h2>

            {/* Empty State Description */}
            <p className="mt-3 max-w-sm text-xs leading-5 text-gray-500 dark:text-gray-400">
              There are currently no upcoming events matching your selected filter
              or search term.
            </p>

            {/* Empty State Buttons */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:bg-[#1c1b1d] dark:text-gray-200 dark:hover:bg-gray-800"
              >
                Reset Filters
              </button>

              <Link
                href="/dashboard/create-event"
                className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                Create New Event
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event._id}
                className="flex h-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Event Thumbnail */}
                <div className="h-52 overflow-hidden bg-muted">
                  <img
                    src={event.thumbnail || "/placeholder-event.jpg"}
                    alt={event.title || "Event"}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>

                {/* Event Information */}
                <div className="flex flex-1 flex-col space-y-4 p-5">
                  <h2 className="line-clamp-1 text-xl font-bold text-foreground">
                    {event.title}
                  </h2>

                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin className="size-4 shrink-0 text-emerald-600" />
                      <span className="line-clamp-1">
                        {event.location}
                      </span>
                    </p>

                    <p className="flex items-center gap-2">
                      <Tag className="size-4 shrink-0 text-emerald-600" />
                      {event.eventType}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays className="size-4 shrink-0 text-emerald-600" />
                      {new Date(event.eventDate).toLocaleDateString()}
                    </p>
                  </div>

                  {/* View Details */}
                  <Link
                    href={`/events/${event._id}`}
                    className="mt-auto block rounded-full bg-emerald-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
