import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-gray-900 to-mauve-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-white mb-4">404</h1>
        <p className="text-red-500 text-xl mb-8">Page not found</p>
        <Link to="/" className="bg-sky-500 hover:bg-sky-400 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
          Go Home
        </Link>
      </div>
    </div>
  );
}
