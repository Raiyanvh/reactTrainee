import { useFavourite } from "../context/FavouritesContext";

function ProductCard({product}) {
    const {toggleFavourite, isFavourite} = useFavourite();

    const favourite = isFavourite(product.id)

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
      <div className="h-52 overflow-hidden bg-slate-100">
        <img
          src={product.img}
          alt={product.name}
          className="h-full w-full object-contain p-3"
        />
      </div>

      <div className="p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-tight text-slate-900">{product.name}</h3>
          <button
            type="button"
            aria-label={favourite ? "Remove from favourites" : "Add to favourites"}
            onClick={() => toggleFavourite(product)}
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-xl text-rose-500 transition hover:bg-rose-50 focus:outline-none focus:ring-4 focus:ring-rose-100"
          >
            <i className={favourite ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
          </button>
        </div>
        <p className="text-lg font-bold text-indigo-600">₹{product.price}</p>
      </div>
    </article>
  )
}
export default ProductCard