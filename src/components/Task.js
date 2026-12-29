import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask, toggleTask } from "../redux/tasksSlice";

function Task({ task }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.description);
  const dispatch = useDispatch();

  const handleSave = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(editTask({ id: task.id, description: text.trim() }));
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li>
        <form className="row" onSubmit={handleSave}>
          <input
            aria-label="Edit task"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit">Save</button>
        </form>
      </li>
    );
  }

  return (
    <li className="row">
      <label className={task.isDone ? "done" : ""}>
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        {task.description}
      </label>
      <button className="secondary" onClick={() => setIsEditing(true)}>
        Edit
      </button>
    </li>
  );
}

export default Task;
