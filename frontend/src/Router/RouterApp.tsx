
// qua passo i link URL a tutti i component ? 
// e dove definisco tutte le rotte 
import { Route, Routes } from "react-router-dom"
import Home from "../Pages/Home"
import Philosophy from "../Pages/Philosophy"
import Clothes from "../Pages/Clothes"
import SignInBusiness from "../Pages/SignInBusiness"
import LogInBusiness from "../Pages/LogInBusiness"
import DashPage from "../Pages/DashPage"
import ProtectedRoute from "./ProtectedRoute"

export default function RouterApp(){
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/philosophy" element={<Philosophy/>}/>
            <Route path="/Clothes" element={<Clothes/>}/>
            <Route path="/signin-business" element={<SignInBusiness/>}/>
            <Route path="/login-business" element={<LogInBusiness/>}/>
            <Route path="/dash" element={<ProtectedRoute>
                         <DashPage />
                         </ProtectedRoute>}/>
            </Routes>
    )
}

// percorsi e vie 