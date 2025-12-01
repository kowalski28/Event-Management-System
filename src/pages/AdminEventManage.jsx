import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/Alert";

const defaultForm = {
  title: "",
  description: "",
  venue: "",
  category: "",
  maxSeats: "",
  date: "",
};

const AdminEventManage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { token } = useAuth();

  const [form, setForm] = useState(defaultForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    const loadEvent = async () => {
      try {
        const data = await api.getEvent(id);
        setForm({
          title: data.title,
          description: data.description,
          venue: data.venue,
          category: data.category || "",
          maxSeats: data.maxSeats || "",
          date: data.date
            ? new Date(data.date).toISOString().slice(0, 16)
            : "",
        });
      } catch (err) {
        setStatus({ type: "error", message: err.message });
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
  }, [id, isEditing]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      maxSeats: form.maxSeats ? Number(form.maxSeats) : null,
      date: form.date ? new Date(form.date).toISOString() : null,
    };
    if (!payload.title || !payload.description || !payload.venue || !payload.date) {
      setStatus({
        type: "error",
        message: "Title, description, venue, and date are required.",
      });
      return;
    }

    try {
      setSubmitting(true);
      if (isEditing) {
        await api.updateEvent(id, payload, token);
      } else {
        await api.createEvent(payload, token);
      }
      setStatus({
        type: "success",
        message: `Event ${isEditing ? "updated" : "created"} successfully.`,
      });
      setTimeout(() => navigate("/admin/dashboard"), 1600);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!isEditing) return;
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await api.deleteEvent(id, token);
      navigate("/admin/dashboard");
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  };

  if (loading) {
    return <p>Loading event...</p>;
  }

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-brand">
            {isEditing ? "Update Event" : "Create Event"}
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            {isEditing ? "Edit Event Details" : "Create a New Event"}
          </h1>
        </div>
        {isEditing ? (
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-md border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
          >
            Delete Event
          </button>
        ) : null}
      </header>

      {status.message ? <Alert type={status.type} message={status.message} /> : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        {[
          ["title", "Event Title", "text"],
          ["description", "Description", "textarea"],
          ["venue", "Venue", "text"],
          ["category", "Category", "text"],
          ["maxSeats", "Maximum Seats", "number"],
        ].map(([field, label, type]) => (
          <label key={field} className="block text-sm font-medium text-slate-600">
            {label}
            {type === "textarea" ? (
              <textarea
                value={form[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                rows={4}
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            ) : (
              <input
                type={type}
                value={form[field]}
                onChange={(e) => handleChange(field, e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            )}
          </label>
        ))}

        <label className="block text-sm font-medium text-slate-600">
          Date & Time
          <input
            type="datetime-local"
            value={form.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-brand py-3 text-white shadow hover:bg-brand-dark disabled:opacity-70"
        >
          {submitting ? "Saving..." : isEditing ? "Update Event" : "Create Event"}
        </button>
      </form>
    </section>
  );
};

export default AdminEventManage;


