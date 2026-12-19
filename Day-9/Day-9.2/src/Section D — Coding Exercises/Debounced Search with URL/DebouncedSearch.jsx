import { useEffect, useState } from 'react'
import { getDebounced } from '../../Services/productService'
import './DebouncedSearch.css'
import { useSearchParams } from 'react-router-dom';

// console.log(await getDebounced());

function DebouncedSearch() {
    //URL qurey parameters
    const [searchParams, setSearchParams] = useSearchParams();

    // Read initial search from URL
    const urlQuery = searchParams.get("q") ?? "";

    // State 1: Original API dat
    const [users, setUsers] = useState([]);

    //state 2: Error and loading
    const [error, setError] = useState();
    const [loading, setLoading] = useState(false);

    //state 3: Immediate input value
    const [draft, setDraft] = useState(urlQuery);
    console.log(draft);

    // State 2: Debounced input value
    const [debounce, setDebounce] = useState(urlQuery);

    // STEP 1: Fetch users
    useEffect(() => {
        async function debounced(){
            const controller = new AbortController();
            try{
                setLoading(true);
                setError("");

                const data = await getDebounced({signal: controller.signal});
                setUsers(data.users);
                // console.log(data.users);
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
        debounced();
    }, []);

    // STEP 2: Sync input when URL changes
    useEffect(() => {
        setDraft(urlQuery);
        setDebounce(urlQuery);
    }, [urlQuery]);

    // STEP 3: Debounce the input
    useEffect(() => {
        const timeId = setTimeout(() => {
            setDebounce(draft.trim());
        }, 500);
        
        return () => {
            clearTimeout(timeId);
        }
    }, [draft]);

    // STEP 4: Update URL after debounce
    useEffect(() => {
        const next = new URLSearchParams(searchParams);

        if(debounce){
            next.set("q", debounce);
        }else{
            next.delete("q");
        }

        // Avoid unnecessary URL updates
        if(next.toString !== searchParams.toString()){
            setSearchParams(next, {replace: true});
        }
    }, [debounce, searchParams, setSearchParams]);

    // STEP 5: Filter users using URL value
    const filteredUsers = users.filter((user) => {
        const qurey = urlQuery.trim().toLocaleLowerCase();

        if(!qurey){
            return true;
        }

        const fullName = `${user.firstName} ${user.lastName}`.toLocaleLowerCase();
        const university = user.university.toLocaleLowerCase();

        return(
            fullName.includes(qurey) ||  university.includes(qurey)
        );
    });


    return (
        <div className='container-debounce'>
            <div className="header">
                <h1>Debounced Search with URL</h1>
                <input 
                    type="search"
                    value={draft} 
                    onChange={(event) => setDraft(event.target.value)} 
                    placeholder='Search Typing...' 
                />
            </div>

            {error && <p>{error}</p>}
            {loading && <p>Loading...</p>}

            <div className="users-grid">
                {filteredUsers.map(user => (
                    <div className="card" key={user.id}>
                        <div className="content-group">
                            <div className="profile">
                                <h3>{user.firstName.at(0)}{user.lastName.at(0)}</h3>
                            </div>
                            <div className="content">
                                <h3>{user.firstName} {user.lastName}</h3>
                                <p>{user.university}</p>
                            </div>
                        </div>
                        <div>
                            <p>Age: {user.age}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DebouncedSearch