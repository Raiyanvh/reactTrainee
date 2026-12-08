import { useSearchParams } from "react-router-dom"
// import ProductDetailsPage from "./ProductDetailsPage"
import { useEffect, useState } from "react"
import { productsList } from "../Services/userService";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import Error from "../components/Error";


function ProductsPage() {
  const [getProducts, setGetProducts] = useState([]);
  const [errorProducts, setErrorProducts] = useState("");
  const [getLoading, setGetLoading] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const page = Number(searchParams.get("page") ?? 1);

  function handleSearchChange(event){
    setSearchParams({
      search: event.target.value,
      page: 1
    })
  }

  function updateParam(key, value){
    const next = new URLSearchParams(searchParams);

    if(value){
      next.set(key,value);
    } else{
      next.delete(key);
    }

    setSearchParams(next);
  }

  useEffect(() => {
    async function getProductsList() {
      const controller = new AbortController();
      try{
        setGetLoading(true);
        setErrorProducts("");

        const data = await productsList({limit: 10, signal: controller.signal});
        setGetProducts(data.products);
        console.log(data.products);
      }catch(error){
        setErrorProducts(error.message);
      }finally{
        if(!controller.signal.aborted){
          setGetLoading(false);
        }
      }
    }
    getProductsList();
  }, []);

  return (
    <div>
      <div className="search-container">
        <div className="search-box">
          <h1>Products Page</h1>

          <input 
            type={search} 
            onChange={handleSearchChange}
            placeholder="Search..."
          />
        </div>
        <p>Search for "{search}", page {page}</p>
        <button onClick={() => updateParam("page", page + 1)}>
          Next Page
        </button>

        <button onClick={() => updateParam("search", "")}>
          Clear Search
        </button>
      </div>
      {getLoading && <Loading/>}
      {errorProducts && <Error error={errorProducts}/>}

      <div className="products-grid">
        {getProducts.map(product => (
          <ProductCard 
            products={product}
            key={product.id}
          />
        ))}
      </div>
    </div>
  )
}

export default ProductsPage