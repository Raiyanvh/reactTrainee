import { useState } from "react"
import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"

function SharedCartCounter() {
    const [cart, setCart] = useState([]);
    // console.log(cart);
    const products = [
        {id: 1, name: "Laptop", price: 20000},
        {id: 2, name: "Mouse", price: 4000},
        {id: 3, name: "Wireless", price: 300}
    ];

    function handleAddToCart(raiyan){
        setCart(previous => [...previous, raiyan]);
    }

    function handleClearCart(){
        setCart([]);
    }


  return (
    <div className="container">
        <Navbar cart={cart} onClearCart={handleClearCart}/>
        {products.map(item => (
            <ProductCard
                key={item.id}
                product={item}
                onAddToCart={handleAddToCart}
            />
        ))}
    </div>
  )
}

export default SharedCartCounter