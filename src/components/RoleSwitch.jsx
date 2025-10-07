import { useAuth } from "../context/AuthContext";

export default function RoleSwitch() {
  const { role, setRole } = useAuth();
  return (
    <select value={role} onChange={(e) => setRole(e.target.value)}>
      <option value="guest">Guest</option>
      <option value="user">User</option>
      <option value="agent">Agent</option>
      <option value="admin">Admin</option>
    </select>
  );
}