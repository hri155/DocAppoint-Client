import { useState } from "react";
import { FaEnvelope, FaUser, FaEdit, FaShieldAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import Modal from "../components/Modal.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const MyProfile = () => {
  const { user, updateProfileLocal } = useAuth();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", photoURL: user?.photoURL || "" });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.patch("/users/profile", form);
      updateProfileLocal(res.data.user);
      toast.success("Profile updated successfully!");
      setOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2 className="mb-6 font-heading text-2xl font-bold text-slate-900 dark:text-white">
        My Profile
      </h2>

      <div className="card overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary-700 to-primary-500" />
        <div className="px-6 pb-8">
          <img
            src={user?.photoURL}
            alt={user?.name}
            className="-mt-12 h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg dark:border-slate-900"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                {user?.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            </div>
            <button onClick={() => setOpen(true)} className="btn-primary">
              <FaEdit /> Update Profile
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <FaUser className="text-primary-500" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Full Name</p>
                <p className="font-semibold text-slate-800 dark:text-slate-100">{user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <FaEnvelope className="text-primary-500" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Email Address</p>
                <p className="font-semibold text-slate-800 dark:text-slate-100">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <FaShieldAlt className="text-primary-500" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Sign-in Method</p>
                <p className="font-semibold capitalize text-slate-800 dark:text-slate-100">
                  {user?.provider}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Update Profile">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email (read-only)</label>
            <input className="input bg-slate-100 dark:bg-slate-800" value={user?.email} readOnly />
          </div>
          <div>
            <label className="label">Name</label>
            <input name="name" value={form.name} onChange={handleChange} required className="input" />
          </div>
          <div>
            <label className="label">Photo URL</label>
            <input name="photoURL" value={form.photoURL} onChange={handleChange} className="input" placeholder="https://..." />
          </div>
          {form.photoURL && (
            <img
              src={form.photoURL}
              alt="Preview"
              className="h-20 w-20 rounded-full border object-cover"
            />
          )}
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default MyProfile;
