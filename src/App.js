import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <main className="app">
      <h1>ToDo</h1>
      <AddTask />
      <ListTask />
    </main>
  );
}

export default App;
