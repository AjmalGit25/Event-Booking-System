import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";

import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import EventDetail from "./pages/EventDetail.jsx";
import Bookings from "./pages/Bookings.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/", element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "events/:eventId", element: <EventDetail /> },
      { path: "bookings", element: <Bookings /> },
    ]
  },
  { path: "*", element: <NotFound /> }
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
