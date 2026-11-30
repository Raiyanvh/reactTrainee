// Section C — Predict the Output (5 Marks)


// 1. What is displayed after one click?

function Demo() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}  

// output: 1;

// ===================================================================
// Q2. What is displayed after one click?

function handleClick() {
  setCount((c) => c + 1);
  setCount((c) => c + 1);
  setCount((c) => c + 1);
}

// output: 3;


// ===================================================================
// Q3. What is b after this code?

const a = [1, 2, 3];
const b = [...a, 4];
console.log(a.length, b.length);

// output: [1,2,3,4];

// ===================================================================
// Q4. What does this log?

const original = { name: "Asha", address: { city: "Pune" } };
const copy = { ...original };
copy.address.city = "Mumbai";
console.log(original.address.city);

// output: Mumbai


// ===================================================================
// Q5. The button is clicked 3 times. What does the screen show, and why?

function Demo() {
  const clicks = useRef("");

  return (
    <>
        {/* string */}
        <input type="text" value={clicks.current} onChange={(event) => { clicks.current = event.target.value; }} />
        <p>{clicks.current}</p>


        {/* number */}
        <button onClick={() => { clicks.current += 1; }}>
        Clicked {clicks.current} times
        </button>
    </>
  );
}

// Changing ref.current does not trigger a re-render
// output: 0 and "";


