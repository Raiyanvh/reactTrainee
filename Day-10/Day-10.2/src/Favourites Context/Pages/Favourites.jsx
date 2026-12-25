import FavouritesCard from "../components/FavouritesCard";
import { useFavourite } from "../context/FavouritesContext"

function Favourites() {
  const {favourite} = useFavourite();
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:px-6 lg:px-8">
        {favourite.map(product => (
          <FavouritesCard key={product.id} product={product}/>
        ))}
        {favourite.length === 0 && (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-slate-500">
            No favourites yet. Add a product using the heart button.
          </p>
        )}
      </section>
    </>
  )
}
export default Favourites