import { useEffect, useState } from "react";


function loadTasks() {
    try{
        const data = JSON.parse(localStorage.getItem("tasks"));
        return data? data : [];
    } catch{
        return [];
    }
}

function DebuggingChallenge() {
  const [tasks, setTasks] = useState(loadTasks);
  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    const newTask = {
        id: Math.floor(Math.random() * 100) + 1,
        title,
        done: false
    }
    setTasks((previous) => [...previous, newTask]);
  }

  function toggle(id) {
    setTasks((prev) => 
        prev.map((t) => (t.id === id ? {...t, done: !t.done} : t))
    );
  }

  const completed = tasks.filter((t) => t.done).length;

  return (
    <div>
      <button onClick={() => addTask("Test")}>Add</button>
      <p>Completed: {completed}</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} onClick={() => toggle(task.id)}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DebuggingChallenge;
