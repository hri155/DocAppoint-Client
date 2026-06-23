import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaHospital,
  FaUserMd,
  FaMoneyBillWave,
  FaClock,
  FaUsers,
  FaArrowLeft,
  FaCalendarPlus,
  FaGraduationCap,
} from "react-icons/fa";
import api from "../api/axios.js";
import Meta from "../components/Meta.jsx";
import Spinner from "../components/Spinner.jsx";
import RatingStars from "../components/RatingStars.jsx";
import BookingModal from "../components/BookingModal.jsx";
import ReviewSection from "../components/ReviewSection.jsx";

const DoctorDetails = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/doctors/${id}`)
      .then((res) => setDoctor(res.data))
      .catch(() => setDoctor(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner label="Loading doctor profile..." />;

  if (!doctor) {
    return (
      <div className="container-px py-24 text-center">
        <h1 className="section-title">Doctor not found</h1>
        <Link to="/appointments" className="btn-primary mt-6">
          Back to All Appointments
        </Link>
      </div>
    );
  }

  return (
    <>
      <Meta
        title={doctor.name}
        description={`${doctor.name} - ${doctor.specialty} at ${doctor.hospital}, ${doctor.location}. ${doctor.description}`}
      />

      <div className="container-px py-10">
        <Link
          to="/appointments"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:underline"
        >
          <FaArrowLeft /> Back to all appointments
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="card overflow-hidden">
              <img src={doctor.image} alt={doctor.name} className="h-80 w-full object-cover" />
              <div className="p-6">
                <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                  {doctor.specialty}
                </span>
                <h1 className="mt-3 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                  {doctor.name}
                </h1>
                <div className="mt-2 flex items-center gap-2">
                  <RatingStars value={doctor.rating} />
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {doctor.rating?.toFixed(1)} rating
                  </span>
                </div>
                <button onClick={() => setModalOpen(true)} className="btn-primary mt-6 w-full">
                  <FaCalendarPlus /> Book Appointment
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card p-6 sm:p-8">
              <h2 className="section-title text-2xl">About the Doctor</h2>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {doctor.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <InfoItem icon={<FaGraduationCap />} label="Qualifications" value={doctor.degrees} />
                <InfoItem icon={<FaUserMd />} label="Experience" value={doctor.experience} />
                <InfoItem icon={<FaHospital />} label="Hospital" value={doctor.hospital} />
                <InfoItem icon={<FaMapMarkerAlt />} label="Location" value={doctor.location} />
                <InfoItem icon={<FaMoneyBillWave />} label="Consultation Fee" value={`৳${doctor.fee}`} />
                <InfoItem
                  icon={<FaUsers />}
                  label="Patients Treated"
                  value={`${doctor.totalPatients}+`}
                />
              </div>

              <div className="mt-8">
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                  <FaClock className="text-primary-500" /> Available Time Slots
                </h3>
                <div className="flex flex-wrap gap-3">
                  {doctor.availability?.map((slot) => (
                    <span
                      key={slot}
                      className="rounded-xl border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300"
                    >
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <ReviewSection doctorId={doctor._id} />
          </div>
        </div>
      </div>

      <BookingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        doctor={doctor}
      />
    </>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
    <span className="mt-0.5 text-primary-500">{icon}</span>
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="font-semibold text-slate-800 dark:text-slate-100">{value}</p>
    </div>
  </div>
);

export default DoctorDetails;
