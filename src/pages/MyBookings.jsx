import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaPhone,
  FaEdit,
  FaTrash,
  FaUserMd,
  FaPlus,
} from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import Spinner from "../components/Spinner.jsx";
import UpdateBookingModal from "../components/UpdateBookingModal.jsx";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  confirmed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  completed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    api
      .get("/appointments/mine")
      .then((res) => setBookings(res.data))
      .catch(() => toast.error("Failed to load your bookings."))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await api.delete(`/appointments/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      toast.success("Appointment deleted successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete appointment.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleUpdated = (updated) => {
    setBookings((prev) => prev.map((b) => (b._id === updated._id ? updated : b)));
  };

  if (loading) return <Spinner label="Loading your bookings..." />;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
          My Bookings
        </h2>
        <span className="rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
          {bookings.length} total
        </span>
      </div>

      {bookings.length === 0 ? (
        <div className="card p-12 text-center">
          <FaCalendarAlt className="mx-auto mb-4 text-4xl text-slate-300" />
          <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">No bookings yet</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Browse doctors and book your first appointment.
          </p>
          <Link to="/appointments" className="btn-primary mt-6">
            <FaPlus /> Book Now
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <img
                src={b.doctorImage || "https://i.ibb.co/0jZ3J0M/avatar-placeholder.png"}
                alt={b.doctorName}
                className="h-20 w-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {b.doctorName}
                  </h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusStyles[b.status]}`}>
                    {b.status}
                  </span>
                </div>
                <p className="text-sm text-primary-600 dark:text-primary-400">{b.specialty}</p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <FaUserMd className="text-primary-400" /> {b.patientName}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-primary-400" /> {b.appointmentDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaClock className="text-primary-400" /> {b.appointmentTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaPhone className="text-primary-400" /> {b.phone}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 sm:flex-col lg:flex-row">
                <button
                  onClick={() => setEditing(b)}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 transition hover:bg-primary-100 dark:bg-primary-900/30 dark:text-primary-300"
                >
                  <FaEdit /> Update
                </button>
                <button
                  onClick={() => handleDelete(b._id)}
                  disabled={deletingId === b._id}
                  className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50 dark:bg-red-900/30 dark:text-red-300"
                >
                  <FaTrash /> {deletingId === b._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <UpdateBookingModal
          open={!!editing}
          appointment={editing}
          onClose={() => setEditing(null)}
          onUpdated={handleUpdated}
        />
      )}
    </div>
  );
};

export default MyBookings;
