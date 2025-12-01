import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client";
import LoadingSpinner from "../components/LoadingSpinner";
import Alert from "../components/Alert";

const initialForm = { name: "", email: "", phone: "" };

const Register = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setLoading(true);
        const data = await api.getEvent(id);
        setEvent(data);
      } catch (err) {
        setStatus({ type: "error", message: err.message });
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
  }, [id]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Full name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (
      !/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/i.test(form.email.trim())
    ) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async (eventSubmit) => {
    eventSubmit.preventDefault();
    if (!validate()) return;
    try {
      setSubmitting(true);
      await api.registerForEvent(id, form);
      setStatus({
        type: "success",
        message: "Registration successful! Check your inbox for confirmation.",
      });
      setForm(initialForm);
      setTimeout(() => navigate(`/events/${id}`), 2000);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading registration form..." />;
  }

  if (!event) {
    return (
      <Alert
        type={status.type || "error"}
        message={
          status.message || "We could not load this event. Please try again."
        }
      />
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow">
        <p className="text-sm uppercase tracking-widest text-brand">
          Register for
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">{event.title}</h1>
        <p className="mt-2 text-slate-600">{event.description}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-slate-900">
          Attendee Details
        </h2>
        {status.message ? (
          <Alert type={status.type} message={status.message} />
        ) : null}
        <label className="block text-sm font-medium text-slate-600">
          Full Name
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`mt-1 w-full rounded-md border px-3 py-2 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 ${
              errors.name ? "border-rose-300" : "border-slate-200"
            }`}
          />
          {errors.name ? (
            <span className="mt-1 block text-xs text-rose-600">
              {errors.name}
            </span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-slate-600">
          Email Address
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`mt-1 w-full rounded-md border px-3 py-2 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 ${
              errors.email ? "border-rose-300" : "border-slate-200"
            }`}
          />
          {errors.email ? (
            <span className="mt-1 block text-xs text-rose-600">
              {errors.email}
            </span>
          ) : null}
        </label>
        <label className="block text-sm font-medium text-slate-600">
          Phone Number
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={`mt-1 w-full rounded-md border px-3 py-2 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 ${
              errors.phone ? "border-rose-300" : "border-slate-200"
            }`}
          />
          {errors.phone ? (
            <span className="mt-1 block text-xs text-rose-600">
              {errors.phone}
            </span>
          ) : null}
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-brand py-3 text-center text-white shadow hover:bg-brand-dark disabled:opacity-70"
        >
          {submitting ? "Submitting..." : "Submit Registration"}
        </button>
      </form>
    </section>
  );
};

export default Register;


