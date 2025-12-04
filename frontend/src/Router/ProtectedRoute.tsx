import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({children}){
  const { token } = useContext(AuthContext); 
    // ⬅ Recupero il token dal contesto

     if (!token) {
        // ⬅ Se non c'è token → redirect al login
        return <Navigate to="/login-business" replace />;
    }

     // ⬅ Se c’è token → mostra la pagina
    return children;
}