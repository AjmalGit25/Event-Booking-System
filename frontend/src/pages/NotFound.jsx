import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-8 text-center">
        <span  className="text-6xl">😕</span>
        <h1 className="text-9xl font-bold text-red-500">404</h1>
        <p className="text-slate-700 text-3xl">Page Not Found</p>
        <p className="text-slate-500 text-xl">Oops! The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="bg-blue-600 hover:bg-blue-800 text-white px-6 py-3 rounded-md transition-colors">
          Go to Home
        </Link>
      </div>
    </div>
  );
}
