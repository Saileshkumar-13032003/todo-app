import { useState, useEffect } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

const API_URL = "http://localhost:5001/api/todos";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. READ: Load todos from Database
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Server response was not ok");
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        console.error("Failed to fetch:", err);
      } finally {
        // THIS IS KEY: It stops the spinner even if the fetch fails
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  // 2. CREATE: Add to DB and update UI
  const addTask = async (text) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!response.ok) throw new Error("Failed to add task");
      const newTodo = await response.json();
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err) {
      console.error("Failed to add:", err);
      alert("Error: Could not save task to database.");
    }
  };

  // 3. UPDATE: Toggle "completed" status
  const toggleTask = async (id, currentStatus) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !currentStatus }),
      });
      const updatedTodo = await response.json();
      setTodos(todos.map((t) => (t._id === id ? updatedTodo : t)));
    } catch (err) {
      console.error("Failed to toggle:", err);
    }
  };

  // 4. DELETE: Remove from DB and UI
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (response.ok) {
        setTodos(todos.filter((todo) => todo._id !== id));
      }
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          My Tasks
        </h1>
        <TodoForm onAdd={addTask} />
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <TodoList todos={todos} onDelete={deleteTask} onToggle={toggleTask} />
        )}
      </div>
    </div>
  );
}
