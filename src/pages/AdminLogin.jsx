import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Alert from "../components/Alert";

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }
    try {
      setLoading(true);
      const { token } = await api.adminLogin(form);
      login(form.email, token);
      setSuccess(
        "Admin login successful. JWT token successfully stored in HTTP-only secure cookie."
      );
      const redirect = location.state?.from?.pathname || "/admin/dashboard";
      setTimeout(() => {
        navigate(redirect, { replace: true });
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md space-y-6 rounded-2xl bg-white p-6 shadow">
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-brand">
          Admin Access
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Sign in to the Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Use your admin credentials to manage events and registrations.
        </p>
      </header>

      <Alert
        type="info"
        title="Valid JWT Token Accepted"
        message="Only authenticated administrators with a valid JWT token can access protected APIs. Unauthorized requests are rejected instantly."
      />

      {error ? <Alert type="error" message={error} /> : null}
      {success ? <Alert type="success" message={success} /> : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium text-slate-600">
          Email Address
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="admin@events.com"
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <label className="block text-sm font-medium text-slate-600">
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-brand py-3 text-white shadow hover:bg-brand-dark disabled:opacity-70"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </section>
  );
};

export default AdminLogin;


