import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProductsPage from './pages/ProductsPage'
import MainLayout from './layouts/MainLayout'
import ProductDetailsPage from './pages/ProductDetailsPage'
import NotFoundPage from './pages/NotFoundPage'

function App(){
  return (
    <>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path='/' element={<HomePage/>} />
          <Route path='/products' element={<ProductsPage/>} />
          <Route path='/products/:productId' element={<ProductDetailsPage/>}/>
          <Route path='/about' element={<AboutPage/>} />
          <Route path='*' element={<NotFoundPage/>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
