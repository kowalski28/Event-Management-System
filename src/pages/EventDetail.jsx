import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/client";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

const field = (label, value) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
    <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
    <p className="mt-1 text-lg font-semibold text-slate-900">{value}</p>
  </div>
);

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await api.getEvent(id);
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return <LoadingSpinner label="Loading event details..." />;
  }

  if (error) {
    return <Alert type="error" title="Unable to load event" message={error} />;
  }

  if (!event) {
    return (
      <Alert
        type="warning"
        title="Event not found"
        message="The event you are looking for may have been removed."
      />
    );
  }

  const dateDisplay = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date(event.date));

  return (
    <article className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow">
        <p className="text-sm uppercase tracking-widest text-brand">
          {event.category || "General"}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">{event.title}</h1>
        <p className="mt-4 text-lg text-slate-600">{event.description}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {field("Date & Time", dateDisplay)}
          {field("Venue", event.venue)}
          {field("Seats", event.maxSeats ? event.maxSeats : "Open")}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/events/${event.id}/register`}
            className="rounded-md bg-brand px-5 py-2 text-white shadow hover:bg-brand-dark"
          >
            Register Now
          </Link>
          <Link
            to="/"
            className="rounded-md border border-slate-200 px-5 py-2 text-slate-700 hover:bg-slate-50"
          >
            Back to Events
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventDetail;


