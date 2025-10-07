import { Routes, Route, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import AgentDashboard from "./pages/AgentDashboard";
import Listings from "./pages/Listings";
import Detail from "./pages/Detail";
import PhotoView from "./pages/PhotoView";
import AddListing from "./pages/AddListing";
import Saved from "./pages/Saved";
import RoleSwitch from "./components/RoleSwitch";
import AddListingBtn from "./components/AddListingBtn";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const { role, fav } = useAuth();
  const nav = useNavigate();

  return (
    <>
      <header className="top-bar">
        <span className="logo" onClick={() => nav("/")} style={{ cursor: "pointer" }}>
          Rentflow360
        </span>

        <RoleSwitch />

        {role === "user" && (
          <button className="saved-btn" onClick={() => nav("/saved")}>
            Saved ({fav.length})
          </button>
        )}

        {(role === "agent" || role === "admin") && (
          <button className="agent-btn" onClick={() => nav("/agent")}>Dashboard</button>
    )}

        <AddListingBtn />

        <span className="role-tag">Role: {role}</span>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agent" element={<AgentDashboard />} />
        <Route path="/listings" element={<Listings />} />
        <Route path="/listing/:id" element={<Detail />} />
        <Route path="/photo/:id" element={<PhotoView />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
    </>
  );
}