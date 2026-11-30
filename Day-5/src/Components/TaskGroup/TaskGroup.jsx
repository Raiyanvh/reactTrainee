import { useEffect, useState } from 'react'
import './TaskGroup.css'
import TaskFilter from "./TaskList/TaskFilter";
import TaskForm from "./TaskList/TaskForm";
import TaskList from "./TaskList/TaskList";
import TaskStats from "./TaskList/TaskStats";

const STORAGE_KEY = "tasks-v1";

function loadTask() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? saved : [];
  } catch {
    return [];
  }
}

function TaskGroup() {
  const [tasks, setTasks] = useState(loadTask);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title) {
    const newTask = {
      id: Math.floor(Math.random() * 10000),
      title,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function editTask(id, title) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title } : task)),
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((task) => !task.completed));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  return (
    <main className="container">
      <h1>Task Manager</h1>
      <TaskForm onAddTask={addTask} />
      <TaskFilter filter={filter} onFilterChange={setFilter} />
      <TaskStats tasks={tasks} onClearCompleted={clearCompleted} />
      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onEdit={editTask}
        onDelete={deleteTask}
      />
    </main>
  );
}

export default TaskGroup;
