import { useEffect, useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function Todoitem({ todo }) {
  const { deleteTodo, toggleTodo, updateTodo } = useTodo();
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoTitle, setTodoTitle] = useState(todo.title);
  const [todoDesc, setTodoDesc] = useState(todo.description);
  const [editError, setEditError] = useState("");

  useEffect(() => {
    setTodoTitle(todo.title);
    setTodoDesc(todo.description);
  }, [todo.title, todo.description]);

  const saveTodo = async () => {
    const title = todoTitle.trim();
    const description = todoDesc.trim();
    if (!title || !description) {
      setEditError("Title and description cannot be empty.");
      return;
    }

    setEditError("");
    const saved = await updateTodo(todo._id, { title, description });
    if (saved) setIsTodoEditable(false);
  };

  const handleEditClick = () => {
    if (todo.completed) return;
    if (isTodoEditable) {
      saveTodo();
    } else {
      setEditError("");
      setIsTodoEditable(true);
    }
  };

  return (
    <article
      className={`flex flex-col gap-2 rounded-lg border border-black/10 px-3 py-2 text-black shadow-sm shadow-white/50 duration-300 sm:flex-row sm:items-center sm:gap-x-3 ${
        todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
      }`}
    >
      <input
        type="checkbox"
        aria-label={`Mark ${todo.title} as ${todo.completed ? "incomplete" : "complete"}`}
        className="cursor-pointer"
        checked={todo.completed}
        onChange={() => toggleTodo(todo._id)}
      />

      <input
        type="text"
        aria-label="Task title"
        className={`w-full rounded-lg border bg-transparent outline-none ${
          isTodoEditable ? "border-black/20 px-2" : "border-transparent"
        } ${todo.completed ? "line-through" : ""}`}
        value={todoTitle}
        onChange={(event) => setTodoTitle(event.target.value)}
        readOnly={!isTodoEditable}
        maxLength={120}
      />

      <input
        type="text"
        aria-label="Task description"
        className={`w-full rounded-lg border bg-transparent outline-none ${
          isTodoEditable ? "border-black/20 px-2" : "border-transparent"
        } ${todo.completed ? "line-through" : ""}`}
        value={todoDesc}
        onChange={(event) => setTodoDesc(event.target.value)}
        readOnly={!isTodoEditable}
        maxLength={1000}
      />

      <button
        type="button"
        aria-label={isTodoEditable ? "Save task" : "Edit task"}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-gray-50 text-sm hover:bg-gray-100 disabled:opacity-50"
        onClick={handleEditClick}
        disabled={todo.completed}
      >
        {isTodoEditable ? "💾" : "✏️"}
      </button>

      <button
        type="button"
        aria-label={`Delete ${todo.title}`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-gray-50 text-sm hover:bg-gray-100"
        onClick={() => deleteTodo(todo._id)}
      >
        ❌
      </button>

      {editError && <p className="text-sm text-red-800 sm:basis-full" role="alert">{editError}</p>}
    </article>
  );
}

export default Todoitem;
