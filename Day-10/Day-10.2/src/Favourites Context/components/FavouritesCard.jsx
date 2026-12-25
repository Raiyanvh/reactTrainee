import { useFavourite } from "../context/FavouritesContext"

function FavouritesCard({product}) {
    const {isFavourite, toggleFavourite} = useFavourite();

    const heartToggle = isFavourite(product.id);
    return (
        <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg sm:flex-row">
            <div className="h-52 shrink-0 overflow-hidden bg-slate-100 sm:h-auto sm:w-56">
                <img
                    src={product.img}
                    alt={product.name}
                    className="h-full w-full object-contain p-4"
                />
            </div>
            <div className="flex flex-1 items-center justify-between gap-4 p-5">
                <div>
                    <h3 className="text-lg font-semibold leading-tight text-slate-900">{product.name}</h3>
                    <p className="mt-2 text-lg font-bold text-indigo-600">₹{product.price}</p>
                </div>
                <button
                    type="button"
                    aria-label={heartToggle ? "Remove from favourites" : "Add to favourites"}
                    onClick={() => toggleFavourite(product)}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full text-xl text-rose-500 transition hover:bg-rose-50 focus:outline-none focus:ring-4 focus:ring-rose-100"
                >
                    <i className={heartToggle ? "fa-solid fa-heart" : "fa-regular fa-heart"} aria-hidden="true"></i>
                </button>
            </div>
        </article>
    )
}
export default FavouritesCard