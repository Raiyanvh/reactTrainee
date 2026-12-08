import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

function MainLayout() {
  return (
    <div>
      <Navbar />
      <main className='container'>
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default MainLayout