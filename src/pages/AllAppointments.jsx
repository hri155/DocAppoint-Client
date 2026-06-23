import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import api from "../api/axios.js";
import Meta from "../components/Meta.jsx";
import DoctorCard from "../components/DoctorCard.jsx";
import Spinner from "../components/Spinner.jsx";

const AllAppointments = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const fetchDoctors = (params = {}) => {
    setLoading(true);
    api
      .get("/doctors", { params })
      .then((res) => setDoctors(res.data))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDoctors({ search, sort });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, sort]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <>
      <Meta
        title="All Appointments"
        description="Browse all available doctors on DocAppoint. Search by name, sort by fee or rating, and book your appointment."
      />

      <section className="bg-gradient-to-b from-primary-50 to-transparent py-14 dark:from-slate-900">
        <div className="container-px text-center">
          <h1 className="section-title">All Appointments</h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
            Explore our full directory of verified doctors and book the right specialist for you.
          </p>
        </div>
      </section>

      <section className="container-px pb-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={handleSearch} className="flex w-full max-w-md gap-2">
            <div className="relative flex-1">
              <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="input pl-11"
                placeholder="Search by doctor name..."
              />
            </div>
            <button type="submit" className="btn-primary px-6">
              Search
            </button>
          </form>

          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input sm:w-56">
            <option value="">Sort by: Newest</option>
            <option value="fee-asc">Fee: Low to High</option>
            <option value="fee-desc">Fee: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
          </select>
        </div>

        {loading ? (
          <Spinner label="Loading doctors..." />
        ) : doctors.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">
              No doctors found
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try a different doctor name or clear your search.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {doctors.map((doc) => (
              <DoctorCard key={doc._id} doctor={doc} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default AllAppointments;
