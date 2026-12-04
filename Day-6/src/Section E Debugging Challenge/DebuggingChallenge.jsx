import { useEffect, useState } from "react";

function Products({ category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController;
    async function product() {
      try{
        setLoading(true);
        setError("");

        const res = await fetch(`https://dummyjson.com/products/category/${encodeURIComponent(category)}`,
          { signal: controller.signal }
        );

        if(!res.ok){
          throw new Error(`Request Stuts ${res.status}`);
        }

        const data = await res.json();
        console.log(data.products);
        setProducts(data.products);
      }catch(error){
        setError(`Error: ${error}`);
      }finally{
        setLoading(false);
      }
    }
    product();
  }, []);

  if (loading) return <p>Loading...</p>;
  if(error) return <p>{error}</p>;

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}

export default Products;