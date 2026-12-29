import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: "1", description: "Read the Redux lesson", isDone: true },
    { id: "2", description: "Build the ToDo app", isDone: false },
  ],
  filter: "all", // "all", "done" or "not"
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push({
        id: nanoid(),
        description: action.payload,
        isDone: false,
      });
    },
    toggleTask: (state, action) => {
      const task = state.list.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.list.find((t) => t.id === id);
      if (task) task.description = description;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
