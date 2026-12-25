import { Link } from "react-router-dom"
import { useFavourite } from "../context/FavouritesContext"

function Navbar() {
    const {favourite} = useFavourite();
  return (
        <nav className="border-b border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between px-4 py-4">
                <Link
                    to="/"
                    className="text-2xl font-bold tracking-tight text-indigo-600 transition hover:text-indigo-700"
                >
                    MyShop
                </Link>

                <div className="flex items-center gap-2 sm:gap-4">
                    <Link
                        to="/"
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        Products
                    </Link>
                    <Link
                        to="/favourite"
                        type="button"
                        aria-label="Favorites"
                        className="flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-2 text-slate-600 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-100"
                    >
                        <i className="fa-solid fa-heart" aria-hidden="true"></i>
                        <span>Favourite {favourite.length}</span>
                    </Link>
                </div>
            </div>
        </nav>
  )
}
export default Navbar