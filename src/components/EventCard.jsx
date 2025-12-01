import { Link } from "react-router-dom";

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

const EventCard = ({ event }) => (
  <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">
        {event.category || "General"}
      </p>
      <h3 className="mt-1 text-xl font-semibold text-slate-900">
        {event.title}
      </h3>
      <p className="mt-2 text-sm text-slate-600">
        {event.description}
      </p>
      <dl className="mt-4 grid gap-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-800">Venue:</span>
          <span>{event.venue}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium text-slate-800">Date:</span>
          <span>{formatDate(event.date)}</span>
        </div>
        {event.maxSeats ? (
          <div className="flex items-center gap-2">
            <span className="font-medium text-slate-800">Seats:</span>
            <span>{event.maxSeats}</span>
          </div>
        ) : null}
      </dl>
    </div>
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        to={`/events/${event.id}`}
        className="rounded-md bg-brand px-4 py-2 text-white shadow hover:bg-brand-dark"
      >
        View Details
      </Link>
      <Link
        to={`/events/${event.id}/register`}
        className="rounded-md border border-brand px-4 py-2 text-brand hover:bg-brand/10"
      >
        Register
      </Link>
    </div>
  </article>
);

export default EventCard;


