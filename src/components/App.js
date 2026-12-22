
import React, { useState } from "react";
import './../styles/App.css';
import Todo from "./Todo";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([...todos, trimmed]);
    setInput("");
  };

  const handleDeleteTodo = (indexToRemove) => {
    setTodos(todos.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      {/* Do not remove the main div */}
      <Todo
        todos={todos}
        input={input}
        setInput={setInput}
        onAddTodo={handleAddTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </div>
  );
};

export default App;
