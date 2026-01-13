import React from "react";

function Todo({ todos, onDelete, onEdit, onToggleStatus }) {
    return (
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    {todo.text} - <b>{todo.status}</b>

                    <button onClick={() => onToggleStatus(todo)}>
                        {todo.status === "PENDING" ? "Complete" : "Undo"}
                    </button>

                    <button onClick={() => onEdit(todo)}>Edit</button>
                    <button onClick={() => onDelete(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>

    );
}

export default Todo;