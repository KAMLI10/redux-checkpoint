import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/tasksSlice";
import Task from "./Task";

const filters = [
  { value: "all", label: "All" },
  { value: "done", label: "Done" },
  { value: "not", label: "Not done" },
];

function ListTask() {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const visibleTasks = list.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <section>
      <div className="filters">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            className={filter === value ? "active" : "secondary"}
            aria-pressed={filter === value}
            onClick={() => dispatch(setFilter(value))}
          >
            {label}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 && <p>No tasks to show.</p>}
      <ul>
        {visibleTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </ul>
    </section>
  );
}

export default ListTask;
