import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-brand" : "text-slate-500 hover:text-slate-900"
  }`;

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
          <span className="rounded-md bg-brand px-2 py-1 text-white">EMS</span>
          <span>Event Management</span>
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/" className={navLinkClass} end>
            Events
          </NavLink>
          <NavLink to="/admin/login" className={navLinkClass}>
            Admin
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/admin/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              <button
                type="button"
                onClick={logout}
                className="rounded-md border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Logout
              </button>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;


