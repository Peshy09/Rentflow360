export default function Trending() {
  const items = [
    { img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=60", title: "Modern 2BR", price: "KSh 1.4 M" },
    { img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=60", title: "3BR Mansion", price: "KSh 3.2 M" },
    { img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=60", title: "Cozy Studio", price: "KSh 800 K" },
  ];

  return (
    <section className="trending">
      <h2>Trending Properties</h2>
      <div className="trend-grid">
        {items.map((t) => (
          <div key={t.title} className="trend-card">
            <img src={t.img} alt={t.title} />
            <div className="trend-info">
              <h4>{t.title}</h4>
              <span>{t.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}