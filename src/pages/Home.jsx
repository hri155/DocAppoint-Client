import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, Navigation } from "swiper/modules";
import {
  FaSearch,
  FaCalendarCheck,
  FaUserMd,
  FaHeartbeat,
  FaShieldAlt,
  FaClock,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
import api from "../api/axios.js";
import Meta from "../components/Meta.jsx";
import DoctorCard from "../components/DoctorCard.jsx";
import Spinner from "../components/Spinner.jsx";

const slides = [
  {
    title: "Your Health, One Tap Away",
    subtitle: "Book appointments with top-rated specialists across every field of medicine.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Trusted Doctors, Verified Profiles",
    subtitle: "Browse detailed profiles, real patient reviews, and transparent fees.",
    image:
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Care That Fits Your Schedule",
    subtitle: "Pick a time slot that works for you and manage bookings from your dashboard.",
    image:
      "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1600&q=80",
  },
];

const steps = [
  { icon: <FaSearch />, title: "Find a Doctor", text: "Search by name or specialty and explore verified profiles." },
  { icon: <FaCalendarCheck />, title: "Book a Slot", text: "Choose a convenient time and confirm in seconds." },
  { icon: <FaUserMd />, title: "Get Treated", text: "Visit your doctor and manage everything from your dashboard." },
];

const features = [
  { icon: <FaShieldAlt />, title: "Secure & Private", text: "JWT-protected sessions keep your medical data safe." },
  { icon: <FaClock />, title: "24/7 Booking", text: "Reserve appointments anytime, from any device." },
  { icon: <FaHeartbeat />, title: "Every Specialty", text: "From cardiology to pediatrics, find the right expert." },
  { icon: <FaStar />, title: "Real Reviews", text: "Decide with confidence using genuine patient feedback." },
];

const specialties = [
  "Cardiologist",
  "Neurologist",
  "Dermatologist",
  "Pediatrician",
  "Orthopedic Surgeon",
  "Gynecologist",
  "ENT Specialist",
  "Psychiatrist",
];

const Home = () => {
  const [topDoctors, setTopDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/doctors/top")
      .then((res) => setTopDoctors(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Meta
        title="Home"
        description="DocAppoint - Book appointments with trusted, top-rated doctors online. Browse specialists, read reviews, and manage your bookings securely."
      />

      {/* Hero slider */}
      <section className="relative">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade, Navigation]}
          effect="fade"
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          loop
          className="h-[560px] w-full"
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full w-full">
                <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-transparent" />
                <div className="container-px absolute inset-0 flex items-center">
                  <div className="max-w-xl text-white">
                    <span className="mb-4 inline-block rounded-full bg-primary-600/90 px-4 py-1 text-sm font-medium">
                      DocAppoint
                    </span>
                    <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                      {slide.title}
                    </h1>
                    <p className="mt-4 max-w-md text-lg text-slate-200">{slide.subtitle}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link to="/appointments" className="btn-primary">
                        Find Appointments <FaArrowRight />
                      </Link>
                      <Link
                        to="/register"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 font-medium text-white transition hover:bg-white hover:text-slate-900"
                      >
                        Get Started
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Stats */}
      <section className="container-px -mt-16 relative z-10">
        <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900 md:grid-cols-4">
          {[
            { value: "500+", label: "Verified Doctors" },
            { value: "50k+", label: "Happy Patients" },
            { value: "30+", label: "Specialties" },
            { value: "4.9★", label: "Average Rating" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-3xl font-extrabold text-primary-600">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top rated doctors */}
      <section className="container-px py-20">
        <div className="mb-10 text-center">
          <h2 className="section-title">Top Rated Doctors</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
            Meet some of our highest-rated specialists, trusted by thousands of patients.
          </p>
        </div>
        {loading ? (
          <Spinner label="Loading top doctors..." />
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {topDoctors.map((doc) => (
              <DoctorCard key={doc._id} doctor={doc} />
            ))}
          </div>
        )}
        <div className="mt-10 text-center">
          <Link to="/appointments" className="btn-outline">
            View All Doctors <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20 dark:bg-slate-900">
        <div className="container-px">
          <div className="mb-12 text-center">
            <h2 className="section-title">How It Works</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
              Booking quality healthcare has never been this simple.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl bg-slate-50 p-8 text-center dark:bg-slate-800">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-3 py-1 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-primary-100 text-2xl text-primary-600 dark:bg-primary-900/40 dark:text-primary-300">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="container-px py-20">
        <div className="mb-12 text-center">
          <h2 className="section-title">Why Choose DocAppoint</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
            Built for patients who value convenience, safety, and quality care.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="card p-6 text-center hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary-100 text-xl text-primary-600 dark:bg-primary-900/40 dark:text-primary-300">
                {f.icon}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties */}
      <section className="bg-white py-20 dark:bg-slate-900">
        <div className="container-px">
          <div className="mb-10 text-center">
            <h2 className="section-title">Browse by Specialty</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
              Whatever your concern, we have the right specialist for you.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {specialties.map((s) => (
              <Link
                key={s}
                to="/appointments"
                className="rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-primary-500 hover:bg-primary-600 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px py-20">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary-700 to-primary-500 px-8 py-14 text-center text-white shadow-2xl">
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Ready to take charge of your health?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-50">
            Join thousands of patients who book trusted doctors through DocAppoint every day.
          </p>
          <Link
            to="/appointments"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-primary-700 transition hover:scale-105"
          >
            Book an Appointment <FaArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
