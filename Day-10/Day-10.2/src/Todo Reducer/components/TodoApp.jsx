import { useEffect, useReducer, useRef, useState } from 'react'
import { initialState, todoReducer } from '../Reducers/todoReducer';

// let state = initialState;

// // TEST 1: Add React tas

// state = todoReducer(state, {
//     any: "ADD",
//     payload: {
//         id: crypto.randomUUID(),
//         title: "Learn React",
//         complete: false
//     }
// });
// console.log("Test 1: ", state)


// state = todoReducer(state, {
//     any: "ADD", 
//     payload: {
//         id: crypto.randomUUID(),
//         title: "kais share marry card.",
//         complete: true
//     }
// });

// console.log("Tast 2: ", state);


function TodoApp() {
    const [state, dispatch] = useReducer(todoReducer, initialState);
    const [text, setText] = useState("");
    const textRef = useRef(null);

    useEffect(() => {
        textRef.current.focus();
    }, []);

    function handleAdd(){
        if(!text.trim()){
            return;
        }

        const newTodo = {
            id: Math.floor(Math.random() * 1000) + 1,
            title: text,
            complete: false
        }

        dispatch({
            any: "ADD", 
            payload: newTodo
        });
        

        textRef.current.focus();
        setText("");
    }

    function handleToggle(id){
        dispatch({
            any: "TOGGLE",
            payload: id
        });
    }

    function handleDelete(id){
        dispatch({
            any: "DELETE",
            payload: id
        })
    }

    function handleClear(){
        dispatch({any: "CLEAR_COMPLETED"});
    }

    return (
        <div className="mx-auto my-10 w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-8">
            <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">Todo App</h1>

            <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                <input type="text" ref={textRef} value={text} onChange={(e) => setText(e.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
                <button onClick={handleAdd} className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200">Add</button>
            </div>

            <div className='mb-4'>
                <button onClick={handleClear} className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100">Clear Complete</button>
            </div>

            <ul className="space-y-3">
                {state.map(todo => (
                    <li key={todo.id} className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/50">
                        <input checked={todo.complete} onChange={() => handleToggle(todo.id)} type="checkbox" className="size-5 shrink-0 accent-indigo-600" />
                        <h3 style={{textDecoration: todo.complete ? "line-through" : "none"}} className="min-w-0 flex-1 break-words text-sm font-medium text-slate-700">{todo.title}</h3>
                        <button onClick={() => handleDelete(todo.id)} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-200">Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoApp