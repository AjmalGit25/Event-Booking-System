import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/useAuth";
import { FaCalendarCheck, FaHeart, FaCalculator, FaUserGroup } from "react-icons/fa6";
import { BsMoonStarsFill } from "react-icons/bs";
import { GoShieldCheck } from "react-icons/go";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUser } = useAuth();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/users/login", form);
      setUser(res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `border border-pink-200 rounded-lg py-2 px-3 text-sm text-gray-800 font-normal font-dmsans outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition duration-300`;

  return (
    <div className="min-h-screen bg-pink-100 flex justify-center px-4">
      <div className="flex bg-white border border-pink-200 rounded-2xl shadow-lg w-5xl h-fit mt-20 overflow-hidden">
        {/* Left Half ========================== */}
        <div className="hidden md:block flex-1 bg-linear-to-br from-pink-950 to-pink-900 p-8">
          <div className="space-y-5">
            <Link to={"/"}
              className="bg-white py-3 px-5 rounded-lg"
            >
              Place4Event
            </Link>

            <h1 className="text-3xl mt-5 text-white font-playfair font-bold">Welcome to Your
              <span className="italic text-pink-500 mx-2">Dream Event</span>
              Hub
            </h1>

            <p className="text-white/80 text-sm">
              Manage your wedding & event planning in one place. Instant OTP login with WhatsApp.
            </p>

            <ul className="space-y-3">
              <li className="flex items-center shrink-0 gap-2">
                <span className="p-2 bg-pink-200/20 rounded-full text-pink-400">
                  <FaCalendarCheck size={12} />
                </span>
                <span className="text-white/90 text-sm font-dmsans">
                  Track all your enquiries & vendor callbacks live
                </span>
              </li>
              <li className="flex items-center shrink-0 gap-2">
                <span className="p-2 bg-pink-200/20 rounded-full text-pink-400">
                  <FaHeart size={12} />
                </span>
                <span className="text-white/90 text-sm font-dmsans">
                  Save & compare favorite venues, resorts & decorators
                </span>
              </li>
              <li className="flex items-center shrink-0 gap-2">
                <span className="p-2 bg-pink-200/20 rounded-full text-pink-400">
                  <FaCalculator size={12} />
                </span>
                <span className="text-white/90 text-sm font-dmsans">
                  Smart Budget Planner & head-to-head expense tracking
                </span>
              </li>
              <li className="flex items-center shrink-0 gap-2">
                <span className="p-2 bg-pink-200/20 rounded-full text-pink-400">
                  <FaUserGroup size={12} />
                </span>
                <span className="text-white/90 text-sm font-dmsans">
                  Guest list organizer with automated WhatsApp RSVP
                </span>
              </li>
              <li className="flex items-center shrink-0 gap-2">
                <span className="p-2 bg-pink-200/20 rounded-full text-pink-400">
                  <BsMoonStarsFill size={12} />
                </span>
                <span className="text-white/90 text-sm font-dmsans">
                  Free Kundali matching & Shubh Vivah Muhurat reports
                </span>
              </li>
            </ul>

            <div className="flex items-center gap-2">
              <span className="text-green-500/50">
                <GoShieldCheck />
              </span>
              <p className="text-white/70 text-xs font-dmsans">100% Safe & Secure. Verified by Plan4Event.</p>
            </div>
          </div>
        </div>

        {/* Right Half (Form) ========================== */}
        <div className="flex-1 flex flex-col p-8">
          <h1 className="text-3xl font-medium mb-2">Login / Register</h1>
          <p className="text-gray-500 text-sm mb-8">Access your dashboard using WhatsApp OTP or Password</p>

          <form onSubmit={handleSubmit}>
            <div className="flex flex-col mb-3">
              <label
                htmlFor="name"
                className="mb-1 font-semibold text-sm text-gray-700 font-dmsans"
              >Mobile Number</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={form.phone}
                required
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col mb-5">
              <label
                htmlFor="password"
                className="mb-1 font-semibold text-sm text-gray-700 font-dmsans"
              >Password</label>
              <input
                type="text"
                id="password"
                name="password"
                value={form.password}
                required
                onChange={handleChange}
                placeholder="Enter your password"
                className={inputClass}
              />
            </div>

            <button className="p-3 bg-linear-to-r from-pink-700 via-pink-600 to-pink-500 font-medium text-white w-full rounded-xl cursor-pointer">Login</button>
          </form>

          {/* Signup Navigation =================== */}
          <p className="text-gray-500 text-sm mt-5">Don't have an account? <Link to="/signup" className="text-pink-500 font-semibold">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
}
