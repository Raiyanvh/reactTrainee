const FLITERS = [
  {value: "all", lable: "All"},
  {value: "active", lable: "Active"},
  {value: "completed", lable: "Completed"},
]


function TaskFilter({filter, onFilterChange}) {
  return (
    <div className="filters">
      {FLITERS.map((item) => (
        <button
          key={item.value}
          className={filter === item.value? "active" : ""}
          onClick={() => onFilterChange(item.value)}
        >
          {item.lable}
        </button>
      ))}
    </div>
  )
}

export default TaskFilter