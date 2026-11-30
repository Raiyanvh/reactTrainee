import { useEffect, useState } from "react";

function loadNumber(){
    try{
        const data = JSON.parse(localStorage.getItem("Numbers"));
        return data? data : [];
    } catch{
        return [];
    }
}

function ListOperations() {
    const [numbers, setNumbers] = useState(loadNumber);
    // console.log(numbers);

    useEffect(() => {
        localStorage.setItem("Numbers", JSON.stringify(numbers));
    }, [numbers])

    function handleAdd(){
        const randomNumber = Math.floor(Math.random() * 100) + 1
        setNumbers((previou) => [...previou, randomNumber]);
    }

    function handleRemove(){
        setNumbers((previous) => previous.slice(1));
    }

    function handleSort(){
        setNumbers((previous) => [...previous].sort((a,b) => a - b));
    }

    function handleDouble(){
        setNumbers((previous) => previous.map(double => double * 2))
    }

  return (
    <div className="container">
        <h1 className="text-center">2. Immutable List Operations</h1>
        <div className="listoperation">
            <h2 className="text-center">{numbers.join(", ")}</h2>
            <button onClick={handleAdd}>Add</button>
            <button onClick={handleRemove}>Remove</button>
            <button onClick={handleSort}>Sort</button>
            <button onClick={handleDouble}>Double</button>
        </div>
    </div>
  )
}

export default ListOperations