import { useEffect, useState } from "react"
import './UserDirectory.css'

function UserDirectory() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function getProducts() {
            try{
                setLoading(true);
                setError("");
                const response = await fetch("https://dummyjson.com/users?limit=10");
                console.log(response);
    
                if(response.ok === false){
                    throw new Error(`Request Status: ${response.status}`);
                }
    
                const data = await response.json();
                setProducts(data.users);
                console.log(data.users);
            }catch(err){
                setError(err.message);
            } finally{
                setLoading(false)
            }
        }
    
        getProducts();
    }, []);
    
    if(!loading && !error && products.length === 0){
        return <p>"Empty Available prodcuts.</p>;
    }

    return (
        <div className="container">
            <h1>Exercise 1: User Directory</h1>
            <article className="cards-list">
                {loading && (<p>Loading...</p>)}
                {!loading && error && (<p>{error}</p>)}
                {!loading && !error &&
                    (products.map(product => (
                        <div className="card-user" key={product.id}>
                            <div className="img">
                                <img src={product.image} alt={product.firstName} />
                            </div>
                            <div className="badge">
                                <span>{product.firstName.at(0)}</span>
                            </div>
                            <div className="content">
                                <h4><strong>Full name:</strong> {product.firstName} {product.lastName}</h4>
                                <p><strong>Email: </strong>{product.email}</p>
                                <p><strong>Company Name:</strong> {product.company.name}</p>
                            </div>
                        </div>
                    )))
                }
            </article>
        </div>
    )
}

export default UserDirectory