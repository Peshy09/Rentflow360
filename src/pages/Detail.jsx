import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Detail() {
  const { id } = useParams();
  const [p, setP] = useState(null);

  useEffect(() => {
    const sample = [
      {id:"s1",title:"Bright 2BR",location:"Kilimani",price:1200,size:"85 m²",desc:"Two-bedroom near CBD with wifi.",amenities:["Wifi","Parking"],contact:"0712 345 678",img:"https://via.placeholder.com/600x400?text=2BR"},
      {id:"s2",title:"Cozy Studio",location:"Westlands",price:800,size:"35 m²",desc:"Compact studio for young pros.",amenities:["Wifi"],contact:"0712 345 679",img:"https://via.placeholder.com/600x400?text=Studio"},
      {id:"s3",title:"3BR House",location:"Karen",price:2500,size:"200 m²",desc:"Spacious house with garden.",amenities:["Garden","Parking","Wifi"],contact:"0712 345 680",img:"https://via.placeholder.com/600x400?text=3BR"}
    ];
    const saved = JSON.parse(localStorage.getItem("rf_list") || "[]");
    const all = [...saved.map((u) => ({ ...u, amenities: u.amenities || [] })), ...sample];
    setP(all.find((x) => x.id === id));
  }, [id]);

  if (!p) return <p>Listing not found</p>;

  return (
    <section className="detail">
      <img src={p.img} alt={p.title} onClick={() => (window.location = `/photo/${id}`)} />
      <h1>{p.title}</h1>
      <p className="loc">{p.location} · {p.size}</p>
      <p className="price">KSh {p.price}/mo</p>
      <p className="desc">{p.desc}</p>

      <h3>Amenities</h3>
      <ul>{p.amenities.map((a) => <li key={a}>{a}</li>)}</ul>

      <h3>Contact</h3>
      <p>{p.contact}</p>
      <button className="contact-btn">Send Message</button>

      <h3>Safety Tips</h3>
      <small>· Meet in public places · Verify ownership · Never send money before viewing</small>
      <br />
      <button className="report-btn">Report Listing</button>
    </section>
  );
}