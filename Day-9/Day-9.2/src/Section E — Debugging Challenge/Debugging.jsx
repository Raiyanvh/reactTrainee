import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

function ProductList() {
  const [page, setPage] = useState(1);
  const [sorted, setSorted] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
 
  useEffect(() => {
    async function loading(){
        const controller = new AbortController();
        try{
            setError("");
            setLoading(true);

            const response = await fetch('https://dummyjson.com/products?limit=50');
            // console.log(response);

            if(!response.ok){
                throw new Error(`Request Status: ${response.status}`);
            }

            const data = await response.json();
            setSorted(data.products);

        }catch(error){
            if(error.name !== "AbortError"){
                setError(error.message);
            }
        }finally{
            setLoading(false);
        }
    }
    loading();
  }, []);

  const Page_Size = 10;

  const normalized = search.trim().toLocaleLowerCase();

  const filtered = sorted.filter((p) => p.title.toLowerCase().includes(normalized));
  
  const sort = [...filtered].sort((a, b) => a.price - b.price);
  const totalPages = Math.max(1, Math.ceil(sort.length / Page_Size));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * Page_Size;

  const visible = sort.slice(start, start + Page_Size);

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {visible.map((p) => (
        <div key={p.id}>{p.title} - {p.price}</div>
      ))}
      <p>Page {page} of {totalPages}</p>
      <button onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1}>previous</button>
      <button onClick={() => setPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
    </div>
  );
}

export default ProductList
