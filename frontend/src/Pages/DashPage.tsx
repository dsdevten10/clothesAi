import Dashboard from "../components/MainComponents/Dashboard"
import HeaderProtected from "../components/HeaderProtected";
import Footer from "../components/Footer"

import { useContext, useEffect } from "react";
import {AuthContext} from "../context/AuthContext";


export default function DashPage(){
      const { token } = useContext(AuthContext);
// TEST: stampa il token quando la pagina viene caricata
  useEffect(() => {
    console.log("TOKEN DAL CONTEXT:", token);
  }, [token]);
    return(
        <>
        <HeaderProtected/>
                <Dashboard/>
        <Footer/>
        </>
    )
}