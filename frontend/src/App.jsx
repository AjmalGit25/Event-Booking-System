import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-gray-900 to-mauve-950">

      {/* Render All child pages */}
      <Outlet />
    </div>
  );
}

export default App;
