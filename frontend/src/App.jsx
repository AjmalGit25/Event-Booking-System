import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-sky-800 to-sky-950">
      <Outlet />
    </div>
  );
}

export default App;
