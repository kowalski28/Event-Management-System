import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import EventCard from "../components/EventCard";
import FilterBar from "../components/FilterBar";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const data = await api.listEvents();
        setEvents(
          data.sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          )
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          events
            .map((item) => item.category)
            .filter(Boolean)
            .map((value) => value.trim())
        )
      ),
    [events]
  );

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.description.toLowerCase().includes(search.toLowerCase()) ||
        event.venue.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = category
        ? event.category?.toLowerCase() === category.toLowerCase()
        : true;

      const matchesDate = dateFilter
        ? new Date(event.date) >= new Date(dateFilter)
        : true;

      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [events, search, category, dateFilter]);

  const hasFilters = Boolean(search || category || dateFilter);

  return (
    <section className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-brand to-brand-dark px-6 py-10 text-white shadow-lg">
        <p className="text-sm uppercase tracking-widest">
          Discover workshops & conferences
        </p>
        <h1 className="mt-2 text-3xl font-semibold md:text-4xl">
          Upcoming Events & Workshops
        </h1>
        <p className="mt-3 text-white/80 md:max-w-3xl">
          Browse curated events, reserve seats, and get instant confirmations.
          Use the filters below to narrow down by topic, category, or date.
        </p>
      </div>

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        date={dateFilter}
        onDateChange={setDateFilter}
        categories={categories}
      />

      {loading ? (
        <LoadingSpinner label="Fetching upcoming events..." />
      ) : error ? (
        <Alert type="error" title="Unable to load events" message={error} />
      ) : filteredEvents.length === 0 ? (
        <Alert
          type="warning"
          title="No events match your filters"
          message={
            hasFilters
              ? "Try adjusting your search, category, or date filters."
              : "We will publish new events soon. Please check back later."
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;


