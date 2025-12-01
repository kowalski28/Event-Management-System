import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/events/new", label: "Create Event" },
  { to: "/admin/registrations", label: "Registrations" },
];

const AdminSidebar = () => (
  <aside className="w-full max-w-xs border-r border-slate-200 bg-white">
    <div className="border-b border-slate-200 p-4">
      <p className="text-sm uppercase tracking-wide text-slate-500">
        Admin Panel
      </p>
      <h2 className="text-xl font-semibold text-slate-900">Event Control</h2>
    </div>
    <nav className="flex flex-col gap-1 p-4">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `rounded-lg px-4 py-2 text-sm font-medium ${
              isActive
                ? "bg-brand text-white shadow"
                : "text-slate-600 hover:bg-slate-100"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default AdminSidebar;


