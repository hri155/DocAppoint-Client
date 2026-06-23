import { Link } from "react-router-dom";
import { FaStethoscope } from "react-icons/fa";

const Logo = ({ light = false }) => (
  <Link to="/" className="flex items-center gap-2">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-600/30">
      <FaStethoscope className="text-lg" />
    </span>
    <span
      className={`font-heading text-xl font-extrabold tracking-tight ${
        light ? "text-white" : "text-slate-900 dark:text-white"
      }`}
    >
      Doc<span className="text-primary-500">Appoint</span>
    </span>
  </Link>
);

export default Logo;
