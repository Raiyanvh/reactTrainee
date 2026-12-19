// console.log(await getUsers({limit: 30}))

import { useEffect, useState } from "react"
import { getUsers } from "../../Services/productService";
import "./SortableTable.css";

function SortableTable() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [active, setActive] = useState({key: null, direction: "asc"});

    // console.log(users);

    useEffect(() => {
        const controller = new AbortController();

        async function loading(){
            try{
                setLoading(true);
                setError("");

                const data = await getUsers({limit: 30, signal: controller.signal});
                setUsers(data.users)
                // console.log(data.users)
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

        loading();

        return () => controller.abort();
    }, []);

    // Handle column header click
    function handleSort(key){
        setActive((previous) => {
            if(previous.key === key){
                return{
                    key,
                    direction: previous.direction === "asc"? "desc" : "asc"
                };
            }

            return {
                key,
                direction: "asc"
            };
        });
    }

    // Derived data: sort a COPY of the original array
    const sortedUsers = [...users].sort((a,b) => {
        const {key, direction} = active;

        if(!key){
            return 0;
        }

        let comparison = 0;

        if(key === "name"){
            comparison = a.firstName.localeCompare(b.firstName);
        }
        
        if(key === "age"){
            comparison = a.age - b.age;
        }

        if(key === "city"){
            comparison = a.address.city.localeCompare(b.address.city);
        }

        return direction === "asc"? comparison : -comparison;
    });

    function getArrow(key){
        if(active.key !== key){
            return "";
        }

        return active.direction === "asc"? "▲" : "▼";
    }
    
    return (
        <>
            <table className="sortable-table">
                <caption>Sortable Table</caption>
                <thead>
                    <tr>
                       <th onClick={() => handleSort('name')}>
                            <span>firstName</span>
                            <span>
                                {getArrow('name')}
                            </span>
                       </th>
                       <th onClick={() => handleSort('age')}>
                            <span>Age</span>
                            <span>
                                {getArrow('age')}
                            </span>
                        </th>
                       <th onClick={() => handleSort('city')}>
                            <span>City</span>
                            <span>
                                {getArrow('city')}
                            </span>
                        </th>
                    </tr>
                </thead>

                {error && <p className="margin-top">{error}</p>}
                {loading && <p className="margin-top">Loading Users...</p>}

                <tbody>
                    {sortedUsers.map(user => (
                        <tr key={user.id}>
                            <td>{user.firstName}</td>
                            <td>{user.age}</td>
                            <td>{user.address.city}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default SortableTable