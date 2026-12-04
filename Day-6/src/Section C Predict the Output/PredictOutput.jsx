// Q1. What is logged first, second and third?

// console.log("A");
// fetch("https://dummyjson.com/products/1").then(() => console.log("B"));
// console.log("C");

// output: A
//         C
//         B


// ==============================================================================
// Q2. What does the user see during the first render?

// function Demo() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     fetch("https://dummyjson.com/users/1")
//       .then((res) => res.json())
//       .then(setUser);
//   }, []);

//   return <h1>{user.firstName}</h1>;
// }


// output:  Cannot read properties of null (reading 'firstName')


// ==============================================================================
// Q3. How many times does the effect run in production when id changes from 1 to 2 to 3? 
// (The component mounts with id = 1.)

// useEffect(() => { loadProduct(id); }, [id]);

// output: 1



// ==============================================================================
// Q4. What happens here?

// function Demo() {
//   const [data, setData] = useState([]);
//   fetch("https://dummyjson.com/products").then((r) => r.json()).then((d) => setData(d.products));
//   return <p>{data.length}</p>;
// }


// output:  An infinite loop: every render fetches



// ==============================================================================
// Q5. What is the final URL?

// const query = "red shoes & bags";
// const url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`;

// output: https://dummyjson.com/products/search?q=red%20shoes%20&%20bags

