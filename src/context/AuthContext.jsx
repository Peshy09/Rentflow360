import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [role, setRole] = useState("guest");
  // favourites: array of listing ids
  const [fav, setFav] = useState(
    JSON.parse(localStorage.getItem("rf_fav") || "[]")
  );

  const toggleFav = (id) => {
    const updated = fav.includes(id)
      ? fav.filter((x) => x !== id)
      : [...fav, id];
    setFav(updated);
    localStorage.setItem("rf_fav", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ role, setRole, fav, toggleFav }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);