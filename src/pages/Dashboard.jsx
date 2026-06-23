import { NavLink, Outlet } from "react-router-dom";
import { FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import Meta from "../components/Meta.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const { user } = useAuth();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <>
      <Meta title="Dashboard" description="Manage your DocAppoint bookings and profile in one place." />
      <div className="container-px py-10">
        <div className="mb-8">
          <h1 className="section-title">Dashboard</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Welcome back, <span className="font-semibold text-primary-600">{user?.name}</span>
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <div className="card sticky top-20 p-4">
              <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <img
                  src={user?.photoURL}
                  alt={user?.name}
                  className="h-12 w-12 rounded-full border-2 border-primary-500 object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-white">{user?.name}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                </div>
              </div>
              <nav className="flex flex-col gap-1">
                <NavLink to="/dashboard/bookings" className={linkClass}>
                  <FaCalendarAlt /> My Bookings
                </NavLink>
                <NavLink to="/dashboard/profile" className={linkClass}>
                  <FaUserCircle /> My Profile
                </NavLink>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
