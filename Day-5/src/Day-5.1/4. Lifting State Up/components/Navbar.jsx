
function Navbar({cartCount}) {
  return (
    <div className="navbar">
        <h2>My Shop</h2>
        <span>Cart: {cartCount}</span>
    </div>
  )
}

export default Navbar