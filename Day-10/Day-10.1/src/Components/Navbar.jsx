import React from 'react'
import { Link } from 'react-router-dom'
import ThemeButton from './ThemeButton'
import CartLink from './CartLink'

function Navbar() {
  return (
    <div className='navbar'>
        <Link className='logo' to='/'>My Store</Link>

        <div className="nav-actions">
          <ThemeButton/>
          <CartLink/>
        </div>
    </div>
  )
}

export default Navbar