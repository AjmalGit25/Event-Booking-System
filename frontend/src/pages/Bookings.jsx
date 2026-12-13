import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Bookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("/events/me");
        setBookings(res.data.bookings);
      } catch (err) {
        if (err.response?.status === 401) navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleCancel = async (eventId, bookingId) => {
    setMessage(null);
    setCancelling(bookingId);
    try {
      await api.post(`/events/${eventId}/cancel`);
      setBookings((prev) =>
        prev.map((b) => b._id === bookingId ? { ...b, status: "cancelled" } : b)
      );
      setMessage({ type: "success", text: "Booking cancelled successfully." });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || err.message });
    } finally {
      setCancelling(null);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link to="/" className="text-white text-xl font-bold tracking-tight">EventHub</Link>
        <Link to="/" className="text-sky-200 hover:text-white text-sm transition-colors">
          Browse Events
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-white mb-2">My Bookings</h1>
        <p className="text-sky-200 mb-8">All your event bookings in one place</p>

        {message && (
          <div className={`rounded-lg px-4 py-3 mb-6 text-sm ${message.type === "success" ? "bg-green-500/20 border border-green-400 text-green-200" : "bg-red-500/20 border border-red-400 text-red-200"}`}>
            {message.text}
          </div>
        )}

        {loading ? (
          <div className="text-sky-200 text-center py-20">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-sky-200 mb-4">You haven't booked any events yet.</p>
            <Link to="/" className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => {
              const event = booking.eventId;
              const isCancelled = booking.status === "cancelled";
              return (
                <div
                  key={booking._id}
                  className={`bg-white/10 border rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isCancelled ? "border-white/5 opacity-60" : "border-white/10"}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-white font-bold text-lg">{event?.name ?? "Event"}</h2>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isCancelled ? "bg-red-500/20 text-red-300" : "bg-green-500/20 text-green-300"}`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-sky-300 text-sm">{event?.venue}</p>
                    <p className="text-sky-300 text-sm">
                      {event?.date && new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sky-300 text-xs">Tickets</p>
                      <p className="text-white font-semibold">{booking.tickets}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sky-300 text-xs">Total Paid</p>
                      <p className="text-white font-semibold">₹{booking.totalPrice}</p>
                    </div>
                    {!isCancelled && (
                      <button
                        onClick={() => handleCancel(event?._id, booking._id)}
                        disabled={cancelling === booking._id}
                        className="text-sm bg-red-500/20 hover:bg-red-500/40 border border-red-400/30 text-red-300 px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {cancelling === booking._id ? "Cancelling..." : "Cancel"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
