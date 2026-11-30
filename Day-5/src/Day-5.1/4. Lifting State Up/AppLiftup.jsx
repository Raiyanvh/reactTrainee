import { useState } from "react"
import './AppLiftup.css'
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"

function AppLiftup() {
  const [cartCount, setCartCount] = useState(0);

  function handleAddCart() {
    setCartCount((previouCount) => previouCount + 1)
  }

  return (
    <div>
      <h1 className="text-center">4. Lifting State Up</h1>
      <Navbar cartCount={cartCount} />
      <div className="product-list-life-up">
        <ProductCard name="Wireless Mouse" price={799} onAddToCart={handleAddCart} />
        <ProductCard name="Keyboard" price={499} onAddToCart={handleAddCart} />
      </div>
    </div>
  )
}

export default AppLiftup