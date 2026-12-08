import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import ScrollToTop from "../components/ScrollToTop"

function MainLayout() {
  return (
    <>
        <NavBar/>
        <ScrollToTop/>
        <main className="container">
          <Outlet/>
        </main>
        <Footer/>
    </>
  )
}

export default MainLayout