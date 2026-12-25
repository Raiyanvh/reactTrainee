import { Link } from "react-router-dom"
import { useCart } from "../hooks/useCart"

function CartLink() {
    const {totalItems} = useCart();
    return (
      <div>
        <Link className="cart" to='/cart'>🛒 Cart ({totalItems})</Link>
      </div>
    )
}

export default CartLink