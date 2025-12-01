import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

const AdminRegistrations = () => {
  const { token } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(
    searchParams.get("eventId") || ""
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const hasLoadedEvents = useRef(false);

useEffect(() => {
  if (hasLoadedEvents.current) return;
  const loadEvents = async () => {
    try {
      const data = await api.listEvents();
      setEvents(data);
      if (!selectedEventId && data.length > 0) {
        setSelectedEventId(String(data[0].id));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      hasLoadedEvents.current = true;
    }
  };
  loadEvents();
}, [selectedEventId]);

  useEffect(() => {
    const fetchRegistrations = async () => {
      if (!token || !selectedEventId) return;
      try {
        setLoading(true);
        const data = await api.getRegistrations(selectedEventId, token);
        setRegistrations(data);
        setSearchParams({ eventId: selectedEventId });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, [selectedEventId, token, setSearchParams]);

  const selectedEvent = useMemo(
    () => events.find((event) => String(event.id) === String(selectedEventId)),
    [events, selectedEventId]
  );

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-widest text-brand">
          Registrations
        </p>
        <h1 className="text-3xl font-bold text-slate-900">
          View Attendee Lists
        </h1>
        <p className="text-sm text-slate-600">
          Select an event to see the latest registrations.
        </p>
      </header>

      {error ? <Alert type="error" message={error} /> : null}

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <label className="text-sm font-medium text-slate-600">
          Event
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          >
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading registrations..." />
      ) : registrations.length === 0 ? (
        <Alert
          type="info"
          title="No registrations yet"
          message={
            selectedEvent
              ? `No attendees registered for "${selectedEvent.title}" yet.`
              : "Select an event to view attendees."
          }
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Registered At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {registrations.map((reg) => (
                <tr key={reg.id} className="odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {reg.name}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{reg.email}</td>
                  <td className="px-4 py-3 text-slate-600">{reg.phone}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(reg.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default AdminRegistrations;


