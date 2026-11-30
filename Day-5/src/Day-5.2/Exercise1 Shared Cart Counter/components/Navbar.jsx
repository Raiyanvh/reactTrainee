
function Navbar({cart, onClearCart}) {
  return (
    <div>
        <header className="text-center">
            <h1>1. Shared Cart Counter</h1>
            <p>Cart: {cart.length}</p>
            <button onClick={onClearCart}>Reset </button>
        </header>
    </div>
  )
}

export default Navbar