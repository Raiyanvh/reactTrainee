import './App.css'
import Navbar from './Components/Navbar';
import ProductsPage from './pages/ProductsPage';
import { Route, Routes } from 'react-router-dom';
import CartPage from './pages/CartPage';


function App() {

  return(
    <>
      <Navbar/>
      <main>
        <Routes>
          <Route path='/' element={<ProductsPage/>}/>
          <Route path='/cart' element={<CartPage/>}/>
        </Routes>
        

      </main>
      
    </>
  )
}

export default App
