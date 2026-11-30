import { useEffect, useRef, useState } from "react"

function TaskItem({task, onToggle, onEdit, onDelete}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const editRef = useRef(null);

  // console.log(isEditing);

  useEffect(() => {
    if(isEditing){ 
      editRef.current.focus();
    }

  }, [isEditing]);

  function save(){
    const trimmed = draft.trim();
    if(trimmed){
      onEdit(task.id, trimmed);
    } else{
      setDraft(task.title);
    }
    setIsEditing(false);

  }

  function handleKeyDown(event){
    if(event.key === "Enter"){
      save();
    }

    if(event.key === "Escape"){
      setDraft(task.title);
      setIsEditing(false);
    }
  }

  return (
    <div>
      <li className={task.completed? "task done" : "task"}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        {isEditing?
          (
            <input 
              className="draft"
              ref={editRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={save}
            />
          ) : 
          (
            <span onDoubleClick={() => setIsEditing(true)}>{task.title}</span>
          )
        }

        {/* the thing is , when you clcik on Edit button so it makes isEditign= true , at that time useEffect runs for focus and box gets active, now what you need is once its get active, you need to amke it false    */}
        
        <button 
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
        {/* it do not work toggle. it problem */}
      </li>
    </div>
  )
}

export default TaskItem