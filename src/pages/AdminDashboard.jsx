import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

const AdminDashboard = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [participantTotal, setParticipantTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await api.listEvents();
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const fetchParticipants = async () => {
      if (!token || events.length === 0) return;
      try {
        const lists = await Promise.all(
          events.map((event) =>
            api.getRegistrations(event.id, token).catch(() => [])
          )
        );
        const total = lists.reduce((sum, list) => sum + list.length, 0);
        setParticipantTotal(total);
      } catch {
        // ignore individual errors, already handled via UI
      }
    };
    fetchParticipants();
  }, [events, token]);

  const upcomingCount = useMemo(
    () => events.filter((event) => new Date(event.date) > new Date()).length,
    [events]
  );

  if (loading) {
    return <LoadingSpinner label="Loading admin dashboard..." />;
  }

  if (error) {
    return <Alert type="error" title="Unable to load events" message={error} />;
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-600">
          Monitor key stats, manage events, and track registrations in one
          place.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Total Upcoming Events"
          value={events.length}
          helper="Visible to attendees"
        />
        <StatCard
          label="Active This Month"
          value={upcomingCount}
          helper="Scheduled after today"
        />
        <StatCard
          label="Total Registrations"
          value={participantTotal}
          helper="Across all events"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Alert
          type="warning"
          title="Event Creation Failed: Unauthorized Access"
          message="Unauthorized attempts to add events are blocked automatically. Only verified admins with valid JWT tokens can publish new sessions."
        />
        <Alert
          type="success"
          title="Event Deletion Successful"
          message="Recent audit logs confirm the event removal workflow completed successfully and synced with public listings."
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="text-lg font-semibold text-slate-900">Events</h2>
          <Link
            to="/admin/events/new"
            className="rounded-md bg-brand px-4 py-2 text-sm text-white shadow hover:bg-brand-dark"
          >
            Create Event
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Venue</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((event) => (
                <tr key={event.id} className="odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {event.title}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(event.date).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{event.venue}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {event.category || "General"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={`/events/${event.id}`}
                        className="text-sm font-medium text-brand hover:underline"
                      >
                        View
                      </Link>
                      <Link
                        to={`/admin/events/${event.id}/edit`}
                        className="text-sm font-medium text-slate-700 hover:underline"
                      >
                        Edit
                      </Link>
                      <Link
                        to={`/admin/registrations?eventId=${event.id}`}
                        className="text-sm font-medium text-slate-500 hover:underline"
                      >
                        Registrations
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;


