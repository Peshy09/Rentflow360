import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import ListingCard from "../components/ListingCard";

export default function Saved() {
  const { fav } = useAuth();
  const [list, setList] = useState([]);

  useEffect(() => {
    // merge sample + user-added then keep only favourites
    const sample = [
      {id:"s1",title:"Bright 2BR",location:"Kilimani",price:1200,size:"85 m²",img:"https://via.placeholder.com/300x200?text=2BR"},
      {id:"s2",title:"Cozy Studio",location:"Westlands",price:800,size:"35 m²",img:"https://via.placeholder.com/300x200?text=Studio"},
      {id:"s3",title:"3BR House",location:"Karen",price:2500,size:"200 m²",img:"https://via.placeholder.com/300x200?text=3BR"}
    ];
    const saved = JSON.parse(localStorage.getItem("rf_list") || "[]");
    const all = [...saved, ...sample];
    setList(all.filter((x) => fav.includes(x.id)));
  }, [fav]);

  return (
    <section className="saved">
      <h2>Saved Listings ({fav.length})</h2>
      {list.length === 0 ? (
        <p>No saved listings yet. Browse and hit "Save" on any card.</p>
      ) : (
        <div className="grid">
          {list.map((p) => (
            <ListingCard key={p.id} p={p} onDelete={() => {}} />
          ))}
        </div>
      )}
    </section>
  );
}