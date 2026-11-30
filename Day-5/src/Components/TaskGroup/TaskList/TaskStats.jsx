
function TaskStats({tasks, onClearCompleted}) {
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = tasks.length - completed;
  return (
    <div className="stats">
      <span>{remaining} remaining</span>
      <span>{completed} completed</span>

      {completed > 0 && (
        <button onClick={onClearCompleted}>Clear complete</button>
      )}
    </div>
  )
}

export default TaskStats