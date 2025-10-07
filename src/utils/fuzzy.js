export default function fuzzy(query, target) {
  const words = query.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/).filter(Boolean);
  const t = target.toLowerCase();
  return words.every((w) => t.includes(w));
}