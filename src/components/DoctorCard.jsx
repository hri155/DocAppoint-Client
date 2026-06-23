import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaHospital, FaArrowRight } from "react-icons/fa";
import toast from "react-hot-toast";
import RatingStars from "./RatingStars.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const DoctorCard = ({ doctor }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleViewDetails = () => {
    if (user) {
      navigate(`/doctors/${doctor._id}`);
    } else {
      toast("Please log in to view doctor details.", { icon: "🔒" });
      navigate("/login", { state: { from: { pathname: `/doctors/${doctor._id}` } } });
    }
  };

  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700 shadow dark:bg-slate-900/90 dark:text-primary-300">
          {doctor.specialty}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white shadow">
          ৳{doctor.fee}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
            {doctor.name}
          </h3>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <RatingStars value={doctor.rating} />
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {doctor.rating?.toFixed(1)} ({doctor.experience})
          </span>
        </div>

        <ul className="mt-4 space-y-2 text-sm text-slate-500 dark:text-slate-400">
          <li className="flex items-center gap-2">
            <FaHospital className="text-primary-500" /> {doctor.hospital}
          </li>
          <li className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-primary-500" /> {doctor.location}
          </li>
        </ul>

        <button onClick={handleViewDetails} className="btn-primary mt-5 w-full">
          View Details <FaArrowRight />
        </button>
      </div>
    </article>
  );
};

export default DoctorCard;
