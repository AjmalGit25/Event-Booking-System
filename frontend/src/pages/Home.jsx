import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";

const CATEGORIES = ["concert", "conference", "sports", "theatre", "summit", "exhibition"];

const categoryColors = {
  concert: "bg-pink-500/20 text-pink-200",
  conference: "bg-blue-500/20 text-blue-200",
  sports: "bg-green-500/20 text-green-200",
  theatre: "bg-purple-500/20 text-purple-200",
  summit: "bg-yellow-500/20 text-yellow-200",
  exhibition: "bg-orange-500/20 text-orange-200",
};

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const fetchEvents = async () => {
    try {
      // Search and filter events based on search and category
      const params = {};
      if (search) params.name = search;
      if (category) params.category = category;
      const res = search || category
        ? await api.get("/events/search", { params })
        : await api.get("/events");
      setEvents(res.data.events);
      console.log("Fetched events:", res.data.events);
    } catch (error) {
      console.error("Failed to fetch events", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="min-h-screen">
      {/* ======================== Navbar ====================== */}
      <Navbar/>


      {/* ======================== Main Contents ====================== */}

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="mb-10">
          <h1 className="font-cormorant text-4xl font-bold text-white mb-2">Discover Amazing Events</h1>
          <p className="font-fraunces text-sky-200 text-xl">Find and book the best events near you. Wedding Planners & Event Planning Services</p>
        </div>

        {/* Search & Filter */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-10">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events..."
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="" className="bg-sky-900">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-sky-900 capitalize">{c}</option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Search
          </button>
        </form>

        {/* Events Grid */}
        {loading ? (
          <div className="text-sky-200 text-center py-20">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="text-sky-200 text-center space-y-3 py-20">
            <p>No events found.</p>
            <div>
              <p className="text-xs text-red-300">All Event routes are protected. You must need to signup or login to view and book events.</p>
              <a 
              href="https://drive.google.com/file/d/1x8nSpj2sd33phGl0xCqrxhf4jz1_SXQr/view" target="_blank" rel="noopener noreferrer" 
              className="text-xs text-sky-400/50 hover:bg-sky-500 hover:text-slate-900 px-2 py-0.5 rounded-sm nounderline">
                View Implementation Guidelines
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Link
                key={event._id}
                to={`/events/${event._id}`}
                className="bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl p-6 transition-all hover:scale-[1.02] group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${categoryColors[event.category] || "bg-white/20 text-white"}`}>
                    {event.category}
                  </span>
                  <span className="text-sky-200 text-sm">{event.seats} seats left</span>
                </div>
                <h2 className="font-playfair text-white font-bold text-lg mb-1 group-hover:text-sky-200 transition-colors">
                  {event.name}
                </h2>
                <p className="text-sky-300 text-sm mb-4">{event.venue}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold">₹{event.price}</span>
                  <span className="text-sky-300 text-sm">
                    {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
