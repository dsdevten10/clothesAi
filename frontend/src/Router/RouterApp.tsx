
// qua passo i link URL a tutti i component ? 
// e dove definisco tutte le rotte 
import { Route, Routes } from "react-router-dom"
import Home from "../Pages/Home"
import Philosophy from "../Pages/Philosophy"
import Clothes from "../Pages/Clothes"

export default function RouterApp(){
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/philosophy" element={<Philosophy/>}/>
            <Route path="/Clothes" element={<Clothes/>}/>
        </Routes>
    )
}

// percorsi e vie 