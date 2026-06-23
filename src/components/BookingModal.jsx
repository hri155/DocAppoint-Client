import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "./Modal.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const BookingModal = ({ open, onClose, doctor }) => {
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    patientName: user?.name || "",
    gender: "Male",
    phone: "",
    appointmentDate: "",
    appointmentTime: doctor?.availability?.[0] || "",
    notes: "",
  });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/appointments", {
        doctorId: doctor._id,
        doctorName: doctor.name,
        doctorImage: doctor.image,
        specialty: doctor.specialty,
        fee: doctor.fee,
        ...form,
      });
      toast.success("Appointment booked successfully!");
      onClose(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to book appointment.");
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <Modal open={open} onClose={() => onClose(false)} title={`Book — ${doctor?.name}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Doctor</label>
          <input className="input bg-slate-100 dark:bg-slate-800" value={doctor?.name} readOnly />
        </div>
        <div>
          <label className="label">Your Email</label>
          <input className="input bg-slate-100 dark:bg-slate-800" value={user?.email} readOnly />
        </div>
        <div>
          <label className="label">Patient Name</label>
          <input
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            required
            className="input"
            placeholder="Full name of the patient"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Gender</label>
            <select name="gender" value={form.gender} onChange={handleChange} className="input">
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="label">Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="input"
              placeholder="01XXXXXXXXX"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date</label>
            <input
              type="date"
              name="appointmentDate"
              min={today}
              value={form.appointmentDate}
              onChange={handleChange}
              required
              className="input"
            />
          </div>
          <div>
            <label className="label">Time Slot</label>
            <select
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              required
              className="input"
            >
              {(doctor?.availability || []).map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="label">Notes (optional)</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={3}
            className="input resize-none"
            placeholder="Describe your symptoms or reason for the visit"
          />
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Booking..." : "Confirm Appointment"}
        </button>
      </form>
    </Modal>
  );
};

export default BookingModal;
