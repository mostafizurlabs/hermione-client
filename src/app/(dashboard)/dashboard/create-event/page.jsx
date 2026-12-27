
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Plus,
  Check,
  Image as ImageIcon,
  MapPin,
  Tag,
  Type,
  Users,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { API_URL } from "@/lib/api";

const eventTypes = [
  "Cleanup Drive",
  "Tree Plantation",
  "Clothes Donation",
  "Food Distribution",
  "Blood Donation",
  "Medical Camp",
  "Education Support",
  "Winter Relief",
  "Community Awareness",
  "Disaster Relief",
  "Volunteer Training",
  "Other",
];

const getTodayDate = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 pl-9 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-slate-900";

const labelClass =
  "mb-1.5 block text-[11px] font-bold text-slate-800 dark:text-slate-200";

export default function CreateEventPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [tomorrowDate, setTomorrowDate] = useState("");

  useEffect(() => {
    setTomorrowDate(getTomorrowDate());
  }, []);

  const [form, setForm] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    eventDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Required field validation
    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.eventType ||
      !form.thumbnail.trim() ||
      !form.location.trim() ||
      !form.eventDate
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Title validation
    if (form.title.trim().length < 5) {
      toast.error("Title must be at least 5 characters.");
      return;
    }

    // Description validation
    if (form.description.trim().length < 20) {
      toast.error("Description must be at least 20 characters.");
      return;
    }

    // Future date validation
    if (form.eventDate <= getTodayDate()) {
      toast.error("Event date must be a future date.");
      return;
    }

    try {
      setLoading(true);

      // Get Better Auth JWT token
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Please login to publish an event.");
      }

      // Create event request
      const response = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create event.");
      }

      // Success feedback
      toast.success("Event published successfully!");

      // Reset form
      setForm({
        title: "",
        description: "",
        eventType: "",
        thumbnail: "",
        location: "",
        eventDate: "",
      });

      // Redirect to upcoming events
      router.push("/upcoming-events");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
      console.error("Create Event Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:py-12 dark:bg-[#131312]">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/upcoming-events"
          className="mb-5 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 transition hover:text-teal-600"
        >
          <ArrowLeft size={13} />
          Back to Upcoming Events
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-[#1c1c1b] dark:shadow-none">
          <div className="mb-6">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[10px] font-semibold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
              <Users size={12} />
              Social Service Drive
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Create a Community Event
            </h1>

            <p className="mt-1.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
              Organize a local relief effort, environmental cleanup, or
              community support drive.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={labelClass}>
                Event Title <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Type
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Winter Clothes Distribution – Mirpur 10, Dhaka"
                  maxLength={100}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Event Type <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Tag
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select event type</option>

                    {eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Event Date <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <CalendarDays
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="date"
                    name="eventDate"
                    value={form.eventDate}
                    onChange={handleChange}
                    min={tomorrowDate}
                    className={inputClass}
                    required
                  />
                </div>

                <p className="mt-1 text-[9px] text-slate-400">
                  Date must be a future date.
                </p>
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Location / Venue <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <MapPin
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Mohammadpur Town Hall, Dhaka"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Thumbnail Image URL <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <ImageIcon
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="url"
                  name="thumbnail"
                  value={form.thumbnail}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/photo-..."
                  className={inputClass}
                  required
                />
              </div>

              <p className="mt-1.5 text-[9px] text-slate-500">
                Quick photo themes: Winter Clothes · Blanket Relief · Cleanup
                · Tree Plantation
              </p>
            </div>

            <div>
              <label className={labelClass}>
                Event Description <span className="text-red-500">*</span>
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Explain the purpose of the drive, volunteers required, items being distributed or tasks to complete..."
                rows={4}
                maxLength={2000}
                className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                required
              />

              <p className="mt-1 text-right text-[9px] text-slate-400">
                {form.description.length}/2000 characters
              </p>
            </div>

            <div className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-900">
              <span className="text-[10px] text-slate-500">
                Organizer Email attached:
              </span>

              <span className="break-all text-[10px] font-semibold text-slate-800 dark:text-white">
                {session?.user?.email || "Login required"}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-3.5 text-xs font-bold text-white shadow-md shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? (
                <Check size={16} strokeWidth={3} />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white">
                  <Plus size={13} strokeWidth={2.5} />
                </span>
              )}

              {loading ? "Publishing Event..." : "Publish Event"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
