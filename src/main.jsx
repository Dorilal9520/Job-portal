import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import App from "./App.jsx";
import JobDetail from "./JobDetail.jsx";
import Tracker from "./Tracker.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
  <HashRouter>
    <nav className="container">
      <Link to="/">Jobs</Link> | <Link to="/applications">My Applications</Link>
    </nav>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/job/:id" element={<JobDetail />} />
      <Route path="/applications" element={<Tracker />} />
    </Routes>
  </HashRouter>
);