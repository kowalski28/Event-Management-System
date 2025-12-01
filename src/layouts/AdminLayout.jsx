import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navbar";

const AdminLayout = () => (
  <div className="min-h-screen bg-slate-100">
    <Navbar />
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row">
      <AdminSidebar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AdminLayout;


