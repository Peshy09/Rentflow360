import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import ListingCard from "../components/ListingCard";

export default function AgentDashboard() {
  const { role } = useAuth();
  const [myList, setMyList] = useState([]);
  const [inquiries] = useState(3); // dummy

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("rf_list") || "[]");
    const mine = saved.filter((x) => String(x.id).startsWith("u"));
    setMyList(mine);
  }, []);

  function del(id) {
    const updated = myList.filter((x) => x.id !== id);
    setMyList(updated);
    const all = JSON.parse(localStorage.getItem("rf_list") || "[]");
    localStorage.setItem("rf_list", JSON.stringify(all.filter((x) => x.id !== id)));
  }

  if (role !== "agent" && role !== "admin") return <p>Access denied</p>;

  return (
    <section className="dash">
      <h2>Agent Dashboard</h2>
      <div className="stats">
        <div className="stat"><span>{myList.length}</span><label>Active Listings</label></div>
        <div className="stat"><span>{inquiries}</span><label>New Inquiries</label></div>
      </div>
      <h3>My Listings</h3>
      {myList.length === 0 ? (
        <p>You have no listings yet.</p>
      ) : (
        <div className="grid">{myList.map((p) => <ListingCard key={p.id} p={p} onDelete={() => del(p.id)} />)}</div>
      )}
    </section>
  );
}