import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AddListingBtn() {
  const { role } = useAuth();
  const nav = useNavigate();
  if (role !== "agent" && role !== "admin") return null;

  return (
    <button className="add-btn" onClick={() => nav("/add-listing")}>
      + Add Listing
    </button>
  );
}