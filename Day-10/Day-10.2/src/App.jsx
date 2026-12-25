import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Favourites Context/components/ShopNavbar'
import ThemeButton from './Theme Context/ThemeButton'
import TodoApp from './Todo Reducer/components/TodoApp'
import Products from './Favourites Context/Pages/Products'
import Favourites from './Favourites Context/Pages/Favourites'

function App() {
  return(
    <>
      <div className="container">
        <h1>Theme Context</h1>
        <ThemeButton/>
      </div>

      <div className='container-all'>
        <TodoApp/>
      </div>

      <div className='w-full max-w-5xl mx-auto bg-green-100 p-10 rounded-lg'>
        <h1 className='text-center text-3xl font-bold mb-5'> Favourites Context</h1>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Products/>}/>
          <Route path='/favourite' element={<Favourites/>}/>
        </Routes>
      </div>
    </>
  )
}

export default App
