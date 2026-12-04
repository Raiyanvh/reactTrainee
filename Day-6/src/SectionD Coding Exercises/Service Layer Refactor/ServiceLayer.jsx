import { useEffect, useState } from "react";
import { getUsers } from "./Service/userService"
import './ServiceLayer.css'

// console.log(await getUsers({limit: 20})); 


function ServiceLayer() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController;

        async function load(){
            try{
                setLoading(true);
                setError("");

                const data = await getUsers({limit: 10, signal: controller.signal});
                setUsers(data.users);
                console.log(data.users);

            }catch(error){
                setError(`Error: ${error.message}`);
            }finally{
                setLoading(false);
            }
        }

        load();
    }, []);

    return (
        <div className="container">
            <h1>Exercise 3: Service Layer Refactor</h1>
            {loading && (<p>Loading...</p>)}
            {error && (<p>{error}</p>)}
            {!loading && users.length === 0 && (<p>No Users found.</p>)}
            <article className="service-list">

                {users.map(user => (
                    <div className="card-user-second" key={user.id}>
                        <div className="img">
                            <h2>{user.firstName.at(0)}</h2>
                        </div>
                        <div className="content">
                            <p><strong>Full name:</strong> {user.firstName} {user.lastName}</p>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Gender:</strong> {user.gender}</p>
                            <p><strong>University:</strong> {user.university}</p>
                        </div>
                    </div>
                ))}
            </article>
        </div>
    );
}

export default ServiceLayer