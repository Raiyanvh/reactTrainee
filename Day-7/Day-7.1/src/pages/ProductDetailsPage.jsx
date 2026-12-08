import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import { getProductsById } from "../Services/userService";
// import { request } from "../Services/apiClient";

// console.log(await request('/products'));
// console.log(await getProductsById({productId: 1}));

function ProductDetailsPage() {
    const {productId} = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function load(){
            try{
                setLoading(true);
                setError("");

                const data = await getProductsById({productId, signal: controller.signal});
                setProducts(data);
                console.log(data);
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
        return () => controller.abort();
    }, [productId]);

  return (
    <article className="detail-flex">
        <div className="imgage">
            <img src={products.thumbnail} alt={products.brand}/>
        </div>
        <div className="content-detail">
            <Link to={"/products"}>← Back to products</Link>
            <h1>{products.title}</h1>
            <p>{products.description}</p>
            <p><strong>${products.price}</strong> • ⭐{products.rating}</p>
            <div className="feedback-reviews">
                {products.reviews?.length > 0 ? (
                    products.reviews.map((review, index) => (
                        <div
                        className="feedback-card"
                        key={review.id ?? index}
                        >
                            <p>⭐ {review.rating}</p>
                            <p>{review.comment}</p>
                            <p>{review.reviewerName}</p>
                        </div>
                    ))
                    ) : (
                    <p>No reviews available.</p>
                )}
            </div>
        </div>
    </article>
  )
}

export default ProductDetailsPage