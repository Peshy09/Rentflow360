import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function PhotoView() {
  const { id } = useParams();
  const nav = useNavigate();
  const [src, setSrc] = useState("");

  useEffect(() => {
    // same merge as Detail page
    const sample = [
      {id:"1",img:"https://via.placeholder.com/900x600?text=2BR+Watermarked"},
      {id:"2",img:"https://via.placeholder.com/900x600?text=Studio+Watermarked"},
      {id:"3",img:"https://via.placeholder.com/900x600?text=3BR+Watermarked"}
    ];
    const saved = JSON.parse(localStorage.getItem("rf_list") || "[]");
    const all = [...saved, ...sample];
    const found = all.find((x) => x.id == id);
    setSrc(found ? found.img : "https://via.placeholder.com/900x600?text=Image+Not+Found");
  }, [id]);

  return (
    <div className="photo-view">
      <button className="close" onClick={() => nav(-1)}>✕</button>
      <img src={src} alt="Full view" />
      <div className="watermark">Rentflow360</div>
    </div>
  );
}