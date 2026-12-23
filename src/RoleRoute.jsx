import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function RoleRoute({ children, roles }) {
  const { connexion } = useSelector((state) => state.AuthAcconte);
  if (!connexion) return <Navigate to="/login" />;    
  if (!roles.includes(connexion.role)) return <Navigate to="/" />; 
  return children;
}
export default RoleRoute;