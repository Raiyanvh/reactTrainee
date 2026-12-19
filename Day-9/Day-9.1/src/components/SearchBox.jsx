import { useEffect, useState } from "react"
import { useDebounce } from "../hooks/useDebounce";

function SearchBox({value, onSearch}) {
    const [draft, setDraft] = useState(value);
    const debounced = useDebounce(draft, 400);

    useEffect(() => {
        if(debounced !== value){
            onSearch(debounced)
        }
    }, [debounced]);

    return (
        <>
            <input 
                type="search"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Search products..."
            />
        </>
    )
}

export default SearchBox