import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo.jsx";

const socials = [
  { icon: <FaFacebookF />, href: "https://facebook.com", label: "Facebook" },
  { icon: <FaXTwitter />, href: "https://x.com", label: "X" },
  { icon: <FaLinkedinIn />, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
  { icon: <FaGithub />, href: "https://github.com", label: "GitHub" },
];

const Footer = () => (
  <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
    <div className="container-px py-12">
      <div className="grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            DocAppoint connects you with trusted, verified doctors across every specialty. Browse
            profiles, read reviews, and book appointments in seconds — all from one secure platform.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-primary-600 hover:text-white dark:bg-slate-800 dark:text-slate-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li>
              <Link to="/" className="hover:text-primary-600">Home</Link>
            </li>
            <li>
              <Link to="/appointments" className="hover:text-primary-600">All Appointments</Link>
            </li>
            <li>
              <Link to="/dashboard" className="hover:text-primary-600">Dashboard</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li>support@docappoint.com</li>
            <li>+880 1700 000000</li>
            <li>Dhanmondi, Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
        <p>© {new Date().getFullYear()} DocAppoint. All rights reserved.</p>
        <p>
          Designed &amp; developed by{" "}
          <span className="font-semibold text-primary-600 dark:text-primary-400">Hridi</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
