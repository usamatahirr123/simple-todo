import React from "react";

function TodoList({ todos, onDelete }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} style={{ marginTop: "8px" }}>
          {todo.text}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => onDelete(todo.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
