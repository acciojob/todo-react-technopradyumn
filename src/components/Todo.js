import React from "react";

const Todo = ({ todos, input, setInput, onAddTodo, onDeleteTodo }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTodo();
  };

  return (
    <div className="todo-container">
      <h1>To-Do List</h1>
      <form className="todo-input-group" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add Todo</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo-item">
            <span>{todo}</span>
            <button type="button" onClick={() => onDeleteTodo(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
