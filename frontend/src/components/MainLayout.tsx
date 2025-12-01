// ha al suo interno header + Outlet + Footer 
import Header from "./Header"
import Footer from "./Footer"
import MainComp from "./MainComponents/MainComp"
export default function MainLayout(){
    return(
        <>
        <Header/>
        <MainComp/>
        <Footer/>
        </>
    )
}