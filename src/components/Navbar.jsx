import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaMoon, FaSun, FaSignOutAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/appointments", label: "All Appointments" },
  { to: "/dashboard", label: "Dashboard" },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    toast.success("You have been logged out.");
    navigate("/");
  };

  const navClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200"
        : "text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-300"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="container-px flex h-16 items-center justify-between">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link to="/dashboard/profile" title={user.name}>
                <img
                  src={user.photoURL}
                  alt={user.name}
                  className="h-10 w-10 rounded-full border-2 border-primary-500 object-cover"
                />
              </Link>
              <button onClick={handleLogout} className="btn-outline px-4 py-2 text-sm">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/login" className="btn-outline px-5 py-2 text-sm">
                Login
              </Link>
              <Link to="/register" className="btn-primary px-5 py-2 text-sm">
                Register
              </Link>
            </div>
          )}

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 md:hidden dark:border-slate-700 dark:text-slate-300"
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={navClass}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/dashboard/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-2 dark:bg-slate-900"
                >
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    className="h-9 w-9 rounded-full border-2 border-primary-500 object-cover"
                  />
                  <span className="text-sm font-medium">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="btn-outline py-2 text-sm">
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-outline py-2 text-sm">
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="btn-primary py-2 text-sm"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
