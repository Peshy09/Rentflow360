import { useState, useEffect } from "react";
import ListingCard from "../components/ListingCard";
import fuzzy from "../utils/fuzzy";
import properties from "../data/properties";

export default function Listings() {
  const [list, setList] = useState(properties);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("rf_list") || "[]");
    setList([...saved, ...properties]);
  }, []);

  const filtered = list.filter((p) =>
    fuzzy(query, `${p.title} ${p.location} ${p.size}`)
  );

  return (
    <section className="listings">
      <input
        className="search-bar"
        placeholder="Search listings..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="grid">
        {filtered.map((p) => (
          <ListingCard
            key={p.id}
            p={p}
            onDelete={() => {
              const updated = list.filter((x) => x.id !== p.id);
              setList(updated);
              localStorage.setItem("rf_list", JSON.stringify(updated));
            }}
          />
        ))}
      </div>
    </section>
  );
}