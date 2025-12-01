import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import EventDetail from "./pages/EventDetail";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminEventManage from "./pages/AdminEventManage";
import AdminRegistrations from "./pages/AdminRegistrations";

const App = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/events/:id" element={<EventDetail />} />
      <Route path="/events/:id/register" element={<Register />} />
      <Route path="/admin/login" element={<AdminLogin />} />
    </Route>

    <Route element={<ProtectedRoute />}>
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/events/new" element={<AdminEventManage />} />
        <Route path="/admin/events/:id/edit" element={<AdminEventManage />} />
        <Route path="/admin/registrations" element={<AdminRegistrations />} />
      </Route>
    </Route>
  </Routes>
);

export default App;
