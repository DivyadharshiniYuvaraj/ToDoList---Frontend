import React, { useState, useEffect } from "react";
import axios from "axios";
import Todo from "./components/ToDo";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/todos")
      .then(res => setTodos(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (editId !== null) {
      axios.put(`http://localhost:8080/todos/${editId}`, { text: task })
        .then(res => {
          setTodos(todos.map(t => t.id === editId ? res.data : t));
          setEditId(null);
          setTask("");
        });
    } else {
      axios.post("http://localhost:8080/todos", { text: task })
        .then(res => setTodos([...todos, res.data]));
    }
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/todos/${id}`)
      .then(() => setTodos(todos.filter(t => t.id !== id)));
  };

  const handleEdit = (todo) => {
    setTask(todo.text);
    setEditId(todo.id);
  };

  const toggleStatus = (todo) => {
    const newStatus = todo.status === "PENDING" ? "COMPLETED" : "PENDING";

    axios.put(`http://localhost:8080/todos/${todo.id}/status?status=${newStatus}`)
      .then(() => {
        setTodos(todos.map(t =>
          t.id === todo.id ? { ...t, status: newStatus } : t
        ));
      });
  };

  return (
    <div className="container">
      <h2>To-Do List</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter task..."
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={handleAddOrUpdate}>
        {editId ? "Update" : "Add"}
      </button>

      <Todo
        todos={todos}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onToggleStatus={toggleStatus}
      />
    </div>
  );
}

export default App;
