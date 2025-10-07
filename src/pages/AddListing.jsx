import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddListing() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    title: "", location: "", price: "", size: "", type: "Apartment",
    description: "", img: ""
  });

  function submit(e) {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem("rf_list") || "[]");
    const newItem = {
      id: "u" + Date.now(),
      ...form,
      img: form.img || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=60"
    };
    localStorage.setItem("rf_list", JSON.stringify([newItem, ...existing]));
    nav("/listings");
  }

  return (
    <section className="add-form">
      <h2>Add New Listing</h2>
      <form onSubmit={submit}>
        <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input required placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input required type="number" placeholder="Price (KSh)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input required placeholder="Size (m²)" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Apartment</option><option>Studio</option><option>House</option></select>
        <input placeholder="Paste Unsplash URL (or leave empty for default)" value={form.img} onChange={(e) => setForm({ ...form, img: e.target.value })} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Publish Listing</button>
      </form>
    </section>
  );
}