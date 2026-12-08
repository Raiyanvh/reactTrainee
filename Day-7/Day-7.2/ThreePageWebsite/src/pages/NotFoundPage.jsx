import React from 'react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section>
        <h1>404 - Page not found</h1>
        <p>The page you are looking for does not exsit.</p>
        <Link to="/">Go to the home page</Link>
    </section>
  )
}

export default NotFoundPage