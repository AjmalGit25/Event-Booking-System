import { Outlet } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-linear-to-b from-slate-900 via-gray-900 to-mauve-950">
        <Outlet />
      </div>
    </AuthProvider>
  );
}

export default App;
