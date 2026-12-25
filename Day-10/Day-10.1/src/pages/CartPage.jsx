import { useCart } from '../hooks/useCart'
import { Link } from 'react-router-dom';

export default function CartPage() {
    const {
        items,
        totalItems,
        totalPrice,
        removeItem,
        increase,
        decrease,
        clearCart
    } = useCart();

    if(items.length === 0){
        return (
            <section className='container'>
                <h1>Your cart is empty</h1>
                <Link className='empty-btn' to='/'>Browse products</Link>
            </section>
        );
    }

    return (
        <section className='container'>
            <h1>Your Cart ({totalItems})</h1>
            <div className="cart-grid-row">
                {items.map(item => (
                    <div className="cart-row" key={item.id}>
                        <div className="group-left">
                            <img src={item.thumbnail} alt={item.title} width="80"/>
                            <div>
                                <h3>{item.title}</h3>
                                <p>₹{item.price}</p>
                            </div>
                        </div>

                        <div>
                            <button onClick={() => decrease(item.id)}>
                                -
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => increase(item.id)}>
                                +
                            </button>
                            <strong>
                                ₹{(item.price * item.quantity).toFixed(2)}
                            </strong>
                            <button onClick={() => removeItem(item.id)}>Remove</button>
                        </div>

                    </div>
                ))}
            </div>

            <div className="amount-cart">
                <h2>Total: ₹{totalPrice.toFixed(2)}</h2>
                <button onClick={clearCart}>Clear cart</button>
            </div>
        </section>
    )
}
