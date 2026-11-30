import { useEffect, useRef, useState } from "react";
import './PersistentNotes.css'

const saved = "Notes"

function loadTextarea(){
    try{
        const data = localStorage.getItem(saved);
        return data ? JSON.parse(data) : "";
    }catch{
        return "";
    }
}

function PersistentNotes() {
    const [text, setText] = useState(loadTextarea);
    const [saveAt, setSaveAt] = useState("");
    const [error, setError] = useState("");

    const textRef = useRef(null);
    // console.log(text);

    function handlePersistent(event){
        event.preventDefault();

        if(!text.trim()){
            setError("Typing Required");
            setSaveAt("");
            textRef.current.focus();
            return;
        }
        textRef.current.focus();
        setError("");

        try{
            localStorage.setItem(saved, JSON.stringify(text));
            const currentTime = new Date().toLocaleTimeString(
                "en-GB",
                {hour: "2-digit", minute: "2-digit"}
            );

            setSaveAt(currentTime);
        }catch{
            setSaveAt("Unable to save");
        }

        // setTimeout(() => {
        //     setSaveAt("")
        // }, 2000);
    }

  return (
    <div className='container'>
        <h1 className="text-center">Exercise 3: Persistent Notes</h1>
        <form onSubmit={handlePersistent}>
            <textarea 
                ref={textRef}
                className="persistent"
                name="Persistent Notes" 
                value={text}
                onChange={(event) => setText(event.target.value)}
                id="textarea" 
                placeholder="Write Persistent Notes"
            ></textarea>

            {error && (
                <p className="error-textarea">{error}</p>
            )}
             
            {saveAt && (
                <p className="time-textarea">Save: {saveAt}</p>
            )}
            <button type="submit">Save Notes</button>
        </form>
    </div>
  )
}

export default PersistentNotes