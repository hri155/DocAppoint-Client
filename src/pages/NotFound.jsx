import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";
import Meta from "../components/Meta.jsx";

const NotFound = () => (
  <>
    <Meta title="404 - Page Not Found" description="The page you are looking for does not exist." />
    <div className="container-px flex min-h-[80vh] flex-col items-center justify-center text-center">
      <div className="grid h-24 w-24 place-items-center rounded-3xl bg-primary-100 text-4xl text-primary-600 dark:bg-primary-900/40 dark:text-primary-300">
        <FaExclamationTriangle />
      </div>
      <h1 className="mt-8 font-heading text-7xl font-extrabold text-primary-600">404</h1>
      <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h2>
      <p className="mt-3 max-w-md text-slate-500 dark:text-slate-400">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <Link to="/" className="btn-primary mt-8">
        <FaHome /> Back to Home
      </Link>
    </div>
  </>
);

export default NotFound;
