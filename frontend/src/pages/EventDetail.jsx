import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";

const categoryColors = {
  concert: "bg-pink-500/20 text-pink-200",
  conference: "bg-blue-500/20 text-blue-200",
  sports: "bg-green-500/20 text-green-200",
  theatre: "bg-purple-500/20 text-purple-200",
  summit: "bg-yellow-500/20 text-yellow-200",
  exhibition: "bg-orange-500/20 text-orange-200",
};

export default function EventDetail() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tickets, setTickets] = useState(1);
  const [booking, setBooking] = useState(false);
  const [message, setMessage] = useState(null); // { type: "success"|"error", text }

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("/events");
        const found = res.data.events.find((e) => e._id === eventId);
        if (!found) navigate("/");
        setEvent(found);
      } catch {
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [eventId]);

  const handleBook = async (e) => {
    e.preventDefault();
    setMessage(null);
    setBooking(true);
    try {
      await api.post(`/events/${eventId}/book`, { tickets: Number(tickets) });
      setMessage({ type: "success", text: `Successfully booked ${tickets} ticket(s)!` });
      setEvent((prev) => ({ ...prev, seats: prev.seats - Number(tickets) }));
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="text-sky-200 text-center py-40">Loading...</div>;
  if (!event) return null;

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link to="/" className="text-white text-xl font-bold tracking-tight">EventHub</Link>
        <Link to="/bookings" className="text-sky-200 hover:text-white text-sm transition-colors">
          My Bookings
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <Link to="/" className="text-sky-300 hover:text-white text-sm mb-6 inline-flex items-center gap-1 transition-colors">
          ← Back to events
        </Link>

        <div className="bg-white/10 border border-white/10 rounded-2xl p-8 mt-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${categoryColors[event.category] || "bg-white/20 text-white"}`}>
              {event.category}
            </span>
            <span className="text-sky-200 text-sm font-mono">{event.code}</span>
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">{event.name}</h1>
          <p className="text-sky-300 mb-8">{event.venue}</p>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Date", value: new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
              { label: "Price", value: `₹${event.price} / ticket` },
              { label: "Available Seats", value: event.seats },
              { label: "Total Seats", value: event.totalSeats },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/5 rounded-xl p-4">
                <p className="text-sky-300 text-xs mb-1">{label}</p>
                <p className="text-white font-semibold">{value}</p>
              </div>
            ))}
          </div>

          {/* Booking Form */}
          {event.seats > 0 ? (
            <form onSubmit={handleBook} className="border-t border-white/10 pt-6">
              <h2 className="text-white font-semibold text-lg mb-4">Book Tickets</h2>

              {message && (
                <div className={`rounded-lg px-4 py-3 mb-4 text-sm ${message.type === "success" ? "bg-green-500/20 border border-green-400 text-green-200" : "bg-red-500/20 border border-red-400 text-red-200"}`}>
                  {message.text}
                </div>
              )}

              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <label className="block text-sky-100 text-sm font-medium mb-1">Number of Tickets</label>
                  <input
                    type="number"
                    value={tickets}
                    onChange={(e) => setTickets(e.target.value)}
                    min={1}
                    max={event.seats}
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                </div>
                <div className="text-right">
                  <p className="text-sky-300 text-xs mb-1">Total</p>
                  <p className="text-white font-bold text-xl">₹{event.price * tickets}</p>
                </div>
                <button
                  type="submit"
                  disabled={booking}
                  className="bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
                >
                  {booking ? "Booking..." : "Book Now"}
                </button>
              </div>
            </form>
          ) : (
            <div className="border-t border-white/10 pt-6">
              <div className="bg-red-500/20 border border-red-400 text-red-200 rounded-lg px-4 py-3 text-sm text-center">
                This event is sold out.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
