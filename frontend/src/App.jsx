import { useEffect, useState } from "react";
import { TodoProvider } from "./contexts/TodoContext";
import Todoform from "./components/Todoform";
import Todoitem from "./components/Todoitem";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:2108"
).replace(/\/+$/, "");

async function readApiResponse(response) {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || payload.error || "The request could not be completed.");
  }
  return payload;
}

function App() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const addTodo = async (todo) => {
    try {
      setError("");
      const response = await fetch(`${API_BASE_URL}/api/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo),
      });
      const json = await readApiResponse(response);
      setTodos((current) => [...current, json.data]);
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    }
  };

  const updateTodo = async (id, data) => {
    try {
      setError("");
      const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data }),
      });
      const json = await readApiResponse(response);
      setTodos((current) => current.map((todo) => todo._id === id ? json.data : todo));
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError("");
      const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, { method: "DELETE" });
      await readApiResponse(response);
      setTodos((current) => current.filter((todo) => todo._id !== id));
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    }
  };

  const toggleTodo = async (id) => {
    const target = todos.find((todo) => todo._id === id);
    if (!target) {
      setError("This task is no longer available. Refresh the list and try again.");
      return false;
    }
    return updateTodo(id, { completed: !target.completed });
  };

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/api/todos`, { signal: controller.signal })
      .then(readApiResponse)
      .then((json) => {
        if (!controller.signal.aborted) {
          setTodos(Array.isArray(json.data) ? json.data : []);
        }
      })
      .catch((requestError) => {
        if (!controller.signal.aborted && requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
      <main className="min-h-screen bg-[#172842] py-8">
        <section className="mx-auto w-full max-w-2xl rounded-lg bg-[#1E2A47] p-6 shadow-lg">
          <h1 className="mb-4 text-2xl font-bold text-white">Todo List</h1>
          <p className="text-gray-400">Manage your tasks</p>
          {error && <p className="mt-4 rounded bg-red-100 p-3 text-red-800" role="alert">{error}</p>}
          <div className="mt-6"><Todoform /></div>
          {isLoading ? (
            <p className="mt-6 text-gray-200" role="status">Loading tasks...</p>
          ) : todos.length === 0 ? (
            <p className="mt-6 text-gray-200" role="status">No tasks yet. Add your first task above.</p>
          ) : (
            <div className="mt-6 flex flex-wrap gap-y-3">
              {todos.map((todo) => (
                <div key={todo._id} className="w-full"><Todoitem todo={todo} /></div>
              ))}
            </div>
          )}
        </section>
      </main>
    </TodoProvider>
  );
}

export default App;
