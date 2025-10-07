import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AdminDashboard() {
  const { role } = useAuth();
  const [pending, setPending] = useState([]);
  const [users, setUsers] = useState(12); // dummy
  const [views] = useState([65, 59, 80, 81, 56, 55, 40]); // dummy 7 days

  useEffect(() => {
    // treat every user-added listing as "pending approval"
    const saved = JSON.parse(localStorage.getItem("rf_list") || "[]");
    setPending(saved);
  }, []);

  function approve(id) {
    // remove from pending (simple delete for prototype)
    const updated = pending.filter((x) => x.id !== id);
    setPending(updated);
    localStorage.setItem("rf_list", JSON.stringify(updated));
  }

  function reject(id) {
    approve(id); // same action for prototype
  }

  if (role !== "admin") return <p>Access denied</p>;

  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Page Views",
        data: views,
        backgroundColor: "#0b78e3",
      },
    ],
  };

  return (
    <section className="admin-dash">
      <h2>Admin Dashboard</h2>

      <div className="stats">
        <div className="stat"><span>{users}</span><label>Total Users</label></div>
        <div className="stat"><span>{pending.length}</span><label>Pending Approval</label></div>
      </div>

      <div className="chart-box">
        <h3>7-Day Views</h3>
        <Bar data={chartData} />
      </div>

      <h3>Pending Listings</h3>
      {pending.length === 0 ? (
        <p>No listings pending approval.</p>
      ) : (
        <div className="pending-list">
          {pending.map((p) => (
            <div key={p.id} className="pending-card">
              <img src={p.img} alt={p.title} />
              <div>
                <strong>{p.title}</strong>
                <p>{p.location}</p>
              </div>
              <div className="ap-rej">
                <button className="ap-btn" onClick={() => approve(p.id)}>Approve</button>
                <button className="rej-btn" onClick={() => reject(p.id)}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}