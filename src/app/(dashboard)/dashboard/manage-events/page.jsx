
"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { API_URL } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

function getTodayDate() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

function getTomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function ManageEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Fetch user's events
  const fetchMyEvents = async () => {
    try {
      const { data: tokenData, error } = await authClient.token();

      if (error || !tokenData?.token) {
        toast.error("Please login first.");
        return;
      }

      const response = await fetch(`${API_URL}/my-events`, {
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load events.");
      }

      setEvents(result);
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyEvents();
  }, []);

  // Edit event
  const handleEdit = (event) => {
    setEditingEvent({
      ...event,
      title: event.title || "",
      description: event.description || "",
      eventType: event.eventType || "",
      thumbnail: event.thumbnail || "",
      location: event.location || "",
      eventDate: String(event.eventDate || "").slice(0, 10),
    });
  };

  // Update event
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editingEvent) return;

    if (editingEvent.title.trim().length < 5) {
      toast.error("Title must be at least 5 characters.");
      return;
    }

    if (editingEvent.description.trim().length < 20) {
      toast.error("Description must be at least 20 characters.");
      return;
    }

    if (!editingEvent.eventType) {
      toast.error("Please select an event type.");
      return;
    }

    if (!editingEvent.thumbnail.trim()) {
      toast.error("Please enter an image URL.");
      return;
    }

    if (!editingEvent.location.trim()) {
      toast.error("Please enter a location.");
      return;
    }

    if (
      !editingEvent.eventDate ||
      editingEvent.eventDate < getTomorrowDate()
    ) {
      toast.error("Event date must be a future date.");
      return;
    }

    try {
      setSaving(true);

      const { data: tokenData, error } = await authClient.token();

      if (error || !tokenData?.token) {
        toast.error("Please login first.");
        return;
      }

      const response = await fetch(
        `${API_URL}/events/${editingEvent._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify({
            title: editingEvent.title.trim(),
            description: editingEvent.description.trim(),
            eventType: editingEvent.eventType,
            thumbnail: editingEvent.thumbnail.trim(),
            location: editingEvent.location.trim(),
            eventDate: editingEvent.eventDate,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update event.");
      }

      toast.success("Event updated successfully!");
      setEditingEvent(null);
      await fetchMyEvents();
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  // Delete event
  const handleDelete = async (id) => {
    try {
      setDeletingId(id);

      const { data: tokenData, error } = await authClient.token();

      if (error || !tokenData?.token) {
        toast.error("Please login first.");
        return;
      }

      const response = await fetch(`${API_URL}/events/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete event.");
      }

      setEvents((previous) =>
        previous.filter((event) => event._id !== id)
      );

      if (editingEvent?._id === id) {
        setEditingEvent(null);
      }

      toast.success("Event deleted successfully!");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-muted-foreground">
        Loading your events...
      </div>
    );
  }

  const eventToDelete = events.find(
    (event) => event._id === confirmDeleteId
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Manage Events
        </h1>

        <p className="mt-2 text-muted-foreground">
          View, update and delete your created events.
        </p>
      </div>

      {/* Update Event Dialog */}
      <Dialog
        open={Boolean(editingEvent)}
        onOpenChange={(open) => {
          if (!open && !saving) {
            setEditingEvent(null);
          }
        }}
      >
        <DialogContent className="w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl border border-gray-200 !bg-white p-6 !text-gray-900 shadow-2xl sm:!max-w-[900px] sm:p-9">

          <DialogHeader className="mb-6 text-left">
            <DialogTitle className="text-2xl font-bold !text-gray-900">
              Edit Event
            </DialogTitle>

            <DialogDescription className="text-base !text-gray-500">
              Update your event information below.
            </DialogDescription>
          </DialogHeader>

          {editingEvent && (
            <form
              onSubmit={handleUpdate}
              className="space-y-6"
            >
              {/* Event Title and Event Type */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-semibold text-gray-900">
                    Event Title
                  </label>

                  <input
                    type="text"
                    value={editingEvent.title}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        title: e.target.value,
                      })
                    }
                    minLength={5}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-gray-900">
                    Event Type
                  </label>

                  <select
                    value={editingEvent.eventType}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        eventType: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  >
                    <option value="">
                      Select Event Type
                    </option>
                    <option value="Cleanup Drive">
                      Cleanup Drive
                    </option>
                    <option value="Tree Plantation">
                      Tree Plantation
                    </option>
                    <option value="Clothes Donation">
                      Clothes Donation
                    </option>
                    <option value="Food Distribution">
                      Food Distribution
                    </option>
                    <option value="Blood Donation">
                      Blood Donation
                    </option>
                    <option value="Medical Camp">
                      Medical Camp
                    </option>
                    <option value="Education Support">
                      Education Support
                    </option>
                    <option value="Winter Relief">
                      Winter Relief
                    </option>
                    <option value="Community Awareness">
                      Community Awareness
                    </option>
                    <option value="Disaster Relief">
                      Disaster Relief
                    </option>
                    <option value="Volunteer Training">
                      Volunteer Training
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block font-semibold text-gray-900">
                  Event Description
                </label>

                <textarea
                  value={editingEvent.description}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      description: e.target.value,
                    })
                  }
                  minLength={20}
                  required
                  rows={4}
                  className={inputClass}
                />
              </div>

              {/* Thumbnail and Location */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-semibold text-gray-900">
                    Thumbnail Image URL
                  </label>

                  <input
                    type="url"
                    value={editingEvent.thumbnail}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        thumbnail: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-gray-900">
                    Event Location
                  </label>

                  <input
                    type="text"
                    value={editingEvent.location}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        location: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Event Date */}
              <div>
                <label className="mb-2 block font-semibold text-gray-900">
                  Event Date
                </label>

                <input
                  type="date"
                  value={editingEvent.eventDate}
                  min={getTomorrowDate()}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      eventDate: e.target.value,
                    })
                  }
                  required
                  className={inputClass}
                />
              </div>

              {/* Dialog Footer */}
              <DialogFooter className="flex flex-row justify-end gap-3 border-t border-gray-200 pt-5">
                <button
                  type="button"
                  onClick={() => setEditingEvent(null)}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-100 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  {saving ? "Updating..." : "Update Event"}
                </button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Events List */}
      {events.length === 0 ? (
        <div className="rounded-2xl border bg-card p-10 text-center">
          <h2 className="text-xl font-semibold">
            No Events Found
          </h2>

          <p className="mt-2 text-muted-foreground">
            You have not created any events yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div
              key={event._id}
              className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm"
            >
              <img
                src={event.thumbnail}
                alt={event.title}
                className="h-48 w-full object-cover"
              />

              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold text-emerald-600">
                  {event.eventType}
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  {event.title}
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  {event.location}
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                  Event Date: {event.eventDate}
                </p>

                <div className="mt-auto flex gap-3 pt-5">
                  <button
                    type="button"
                    onClick={() => handleEdit(event)}
                    className="flex-1 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    Update
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(event._id)}
                    disabled={Boolean(deletingId)}
                    className="flex-1 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-[310px] rounded-xl border border-black bg-white p-6 text-gray-900 shadow-xl">

            <h2 className="mb-3 text-center text-base font-extrabold text-black">
              Are you sure you want to delete this event?
            </h2>

            {eventToDelete && (
              <p className="mb-5 text-center text-xs leading-5 text-gray-700">
                "{eventToDelete.title}" will be removed permanently.
              </p>
            )}

            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => handleDelete(confirmDeleteId)}
                disabled={Boolean(deletingId)}
                className="rounded-lg bg-red-600 px-6 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingId ? "Deleting..." : "Delete"}
              </button>

              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                disabled={Boolean(deletingId)}
                className="rounded-lg border border-black px-6 py-2 text-sm text-black hover:bg-gray-100 disabled:opacity-60"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
