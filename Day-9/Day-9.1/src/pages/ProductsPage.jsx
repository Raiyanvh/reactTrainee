import { useEffect, useState } from "react";
import { getCategories, getProducts } from "../Services/productService";
import SearchBox from "../components/SearchBox";
import useListParams from "../hooks/useListParams";
import Pagination from "../components/Pagination";
import ProductFilters from "../components/ProductFilters";
import EmptyState from "../components/EmptyState";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function ProductsPage() {
    const [{search, category, sort, page}, updateParams] = useListParams();
    
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);
    // console.log(products);

    useEffect(() => {
        const controller = new AbortController();
        async function load(){
            try{
                setLoading(true);
                setError("");

                const [productData, categoryData] = await Promise.all([
                    getProducts({signal: controller.signal}),
                    getCategories({signal: controller.signal})
                ]);

                // console.log(productData);
                // console.log(categoryData);

                setProducts(productData.products);
                setCategories(categoryData);
            }catch(error){
                if(error.name !== "AbortError"){
                    setError(error.message);
                }
            }finally{
                if(!controller.signal.aborted){
                    setLoading(false);
                }
            }
        }
        load();
    },[setReloadKey]);

    
    // ================= search ====================
    // const search = "";
    const normalized = search.trim().toLowerCase();

    const searched = normalized ? 
                    products.filter((product) => product.title.toLowerCase().includes(normalized)):
                    products;
    // console.log(searched);
    
    // ================ category ====================
    // const category = "";
    const filtered = category?
                searched.filter(c => c.category === category):
                searched;
    // console.log(filtered);


    // ============== sort ===============
    // const sort = "";
    function sortProducts(list, sort){
        const copy = [...list];

        switch(sort){
            case "price-asc":
                return copy.sort((a,b) => a.price - b.price);
            case "price-desc":
                return copy.sort((a,b) => b.price - a.price);
            case "rating-desc":
                return copy.sort((a,b) => a.rating - b.rating);
            case "title-asc":
                return copy.sort((a,b) => a.title.localeCompare(b.title));
            default:
                return copy;
        }
    }

    const sorted = sortProducts(filtered, sort);
    // console.log(sorted);

    
    // ========== Pagination ==============
    const PAGE_SIZE = 12;

    const totalItems = sorted.length;
    const totalPage = Math.max(1, Math.ceil(totalItems / PAGE_SIZE)); // (1, 194/12 = 17) = 17;
    
    const currentPage = Math.min(Math.max(page, 1), totalPage); // ((2, 1), 17) = 2;

    const start = (currentPage - 1) * PAGE_SIZE;  // (2 - 1) = 1 * 12 = 12;
    const visible = sorted.slice(start, start + PAGE_SIZE);  // (12, 12 + 12 = 24) = 12, 24;
    // console.log(visible);

    //------------- rendering ----------------
    if(loading){
        return <Loading load="Loading..."/>
    } 

    if(error){
        return <ErrorMessage error={error} onRetry={() => setReloadKey((k) => k + 1)}/>
    }

    const hasFilters = search || category || sort;

    return (
        <section className="container">
            <h1>Products</h1>
            <div className="input-group-grid">
                <SearchBox 
                    value={search}
                    
                    onSearch={(value) => updateParams({search: value})} 
                />

                <ProductFilters
                    category={category}
                    sort={sort}
                    categories={categories}
                    onCategoryChange={(value) => updateParams({category: value})}
                    onSortChange={(value) => updateParams({sort: value})}
                />

                {hasFilters &&
                    <button onClick={() => updateParams({search: "", category: "", sort: ""})}>
                        Clear filters
                    </button>
                }

            </div>

            <p className="text-center">
                Showing {visible.length} of {sorted.length} products
            </p>


            {visible.length === 0?
                (<EmptyState message="No products match your filters."/>) :
                (
                    <div className="grid">
                        {visible.map((product) => (
                            <ProductCard key={product.id} product={product}/>
                        ))}
                    </div>
                )
            }

            <Pagination
                page={currentPage}
                totalPage={totalPage}
                onPageChange={(next) => updateParams({ page: next }, { resetPage: false })}
            />
        </section>
    )
}

export default ProductsPage