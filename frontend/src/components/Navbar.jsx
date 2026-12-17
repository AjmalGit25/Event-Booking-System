import { useAuth } from "../context/useAuth.js";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, userLoading, logout } = useAuth();

  if (userLoading) return null;
  console.log("Printing user from Navbar: ", user);

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10" >
      <span className="text-white text-xl font-bold tracking-tight">EventHub</span>
      <div className="flex items-center gap-4">
        <Link to="/bookings" className="text-sky-200 hover:text-white text-sm transition-colors">
          My Bookings
        </Link>
        <button
          onClick={logout}
          className="text-sm bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>
    </nav >
  )
}
