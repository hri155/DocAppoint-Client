import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import RatingStars from "./RatingStars.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ReviewSection = ({ doctorId }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadReviews = () => {
    api
      .get(`/reviews/doctor/${doctorId}`)
      .then((res) => setReviews(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctorId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return toast.error("Please write a short review.");
    setSubmitting(true);
    try {
      await api.post("/reviews", {
        doctorId,
        rating,
        comment,
        userName: user?.name,
        userPhoto: user?.photoURL,
      });
      toast.success("Review added successfully!");
      setComment("");
      setRating(5);
      loadReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-10">
      <h2 className="section-title mb-6 text-2xl">Patient Reviews</h2>

      <form onSubmit={handleSubmit} className="card mb-8 p-5">
        <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
          Share your experience. You can review a doctor after booking an appointment with them.
        </p>
        <div className="mb-3 flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              className="text-2xl"
            >
              <FaStar className={(hover || rating) >= n ? "text-amber-400" : "text-slate-300"} />
            </button>
          ))}
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          className="input resize-none"
          placeholder="Write your review here..."
        />
        <button type="submit" disabled={submitting} className="btn-primary mt-3">
          {submitting ? "Submitting..." : "Submit Review"}
        </button>
      </form>

      {loading ? (
        <p className="text-slate-500">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">
          No reviews yet. Be the first to share your experience!
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {reviews.map((r) => (
            <div key={r._id} className="card p-5">
              <div className="flex items-center gap-3">
                <img
                  src={r.userPhoto || "https://i.ibb.co/0jZ3J0M/avatar-placeholder.png"}
                  alt={r.userName}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{r.userName}</p>
                  <RatingStars value={r.rating} size="text-xs" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {r.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ReviewSection;
