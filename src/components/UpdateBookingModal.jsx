import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "./Modal.jsx";
import api from "../api/axios.js";

const UpdateBookingModal = ({ open, onClose, appointment, onUpdated }) => {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    patientName: appointment?.patientName || "",
    gender: appointment?.gender || "Male",
    phone: appointment?.phone || "",
    appointmentDate: appointment?.appointmentDate || "",
    appointmentTime: appointment?.appointmentTime || "",
    notes: appointment?.notes || "",
  });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.patch(`/appointments/${appointment._id}`, form);
      toast.success("Appointment updated successfully!");
      onUpdated(res.data.appointment);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update appointment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Update Appointment">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Doctor (read-only)</label>
          <input className="input bg-slate-100 dark:bg-slate-800" value={appointment?.doctorName} readOnly />
        </div>
        <div>
          <label className="label">Email (read-only)</label>
          <input className="input bg-slate-100 dark:bg-slate-800" value={appointment?.userEmail} readOnly />
        </div>
        <div>
          <label className="label">Patient Name</label>
          <input name="patientName" value={form.patientName} onChange={handleChange} required className="input" />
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
            <input name="phone" value={form.phone} onChange={handleChange} required className="input" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date</label>
            <input
              type="date"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              required
              className="input"
            />
          </div>
          <div>
            <label className="label">Time</label>
            <input
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              required
              className="input"
            />
          </div>
        </div>
        <div>
          <label className="label">Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} className="input resize-none" />
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </Modal>
  );
};

export default UpdateBookingModal;
