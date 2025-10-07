import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ListingCard({ p, onDelete }) {
  const { role, toggleFav, fav } = useAuth();
  const nav = useNavigate();
  const isSaved = fav.includes(p.id);

  return (
    <div className="lcard">
      <img src={p.img} alt={p.title} onClick={() => nav(`/listing/${p.id}`)} style={{ cursor: "pointer" }} />
      <div className="info" onClick={() => nav(`/listing/${p.id}`)} style={{ cursor: "pointer" }}>
        <h3>KSh {p.price}/mo</h3>
        <p>{p.location}</p>
        <span>{p.size}</span>
      </div>

      <div className="card-actions">
        {role === "user" && (
          <button className="save-btn" onClick={(e) => { e.stopPropagation(); toggleFav(p.id); }}>
            {isSaved ? "Unsave" : "Save"}
          </button>
        )}

        {(role === "agent" || role === "admin") && (
          <button className="del-btn" onClick={(e) => { e.stopPropagation(); onDelete(); }}>
            Delete
          </button>
        )}
      </div>
    </div>
  );
}