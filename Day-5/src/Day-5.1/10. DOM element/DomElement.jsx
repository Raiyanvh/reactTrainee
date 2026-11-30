import { useRef } from "react";


function SearchBox() {
  const inputRef = useRef("focus");
  function focusInput(){
    inputRef.current.focus();
  }

  return(
    <div className="serach">
      <input ref={inputRef} placeholder="Type here"/>
      <button onClick={focusInput}>Focus the input</button>
    </div>
  )
}

function RenderCounter() {
  const renders = useRef(0);
  renders.current += 1;          // changing a ref does not re-render

  return <p>Rendered {renders.current} times</p>;
}

function DomElement() {
  return (
    <div>
      <SearchBox/>
      <RenderCounter/>
    </div>
  )
}

export default DomElement