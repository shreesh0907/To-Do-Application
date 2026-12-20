import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function Todoform() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addTodo } = useTodo();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanDescription) {
      setFormError("Please enter both a title and a description.");
      return;
    }

    setFormError("");
    setIsSubmitting(true);
    const saved = await addTodo({
      title: cleanTitle,
      description: cleanDescription,
      completed: false,
    });
    setIsSubmitting(false);

    if (saved) {
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        aria-label="Task title"
        placeholder="Add a new task"
        className="min-w-0 flex-1 rounded px-4 py-2 focus:outline-none"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={120}
        required
      />
      <input
        type="text"
        aria-label="Task description"
        placeholder="Add the task description"
        className="min-w-0 flex-1 rounded px-4 py-2 focus:outline-none"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        maxLength={1000}
        required
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? "Adding..." : "Add"}
      </button>
      {formError && <p className="text-sm text-red-300 sm:basis-full" role="alert">{formError}</p>}
    </form>
  );
}

export default Todoform;
