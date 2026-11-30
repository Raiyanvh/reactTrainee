import { useRef, useState } from "react"

function TaskForm({onAddTask}) {
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const inputRer = useRef(null);

    function handleSubmit(event){
        event.preventDefault();

        const trimmed = title.trim();
        if(!trimmed){
            setError("Task title is required.");
            inputRer.current.focus();
            return;
        }

        onAddTask(trimmed);
        setTitle("");
        setError("");
        inputRer.current.focus();
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <label htmlFor="task-title">New Task</label>
            <input 
                type="text"
                id="task-title"
                ref={inputRer}
                value={title}
                onChange={(e)=> setTitle(e.target.value)}
                placeholder="e.g. Practise lifting state"
            />

            <button type="submit">Add</button>

            {error && (
                <p className="error">{error}</p>
            )}
            
        </form>
    );
}

export default TaskForm