import { useState } from "react";
import dayjs from "dayjs";

export default function TaskModal({ task, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(
    task || {
      title: "",
      description: "",
      priority: "Low",
      status: "To-Do",
      dueDate: dayjs().format("YYYY-MM-DD"),
    }
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-4 rounded w-96">
        <h2 className="font-bold mb-3">
          {task ? "Edit Task" : "Add Task"}
        </h2>

        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        />

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-2 mb-2 border rounded"
        >
          <option>To-Do</option>
          <option>In-Progress</option>
          <option>Completed</option>
        </select>

        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />

        <div className="flex justify-between">
          <button
            onClick={() => onSave(form)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Save
          </button>

          {task && (
            <button
              onClick={onDelete}
              className="text-red-500"
            >
              Delete
            </button>
          )}
        </div>

        <button
          onClick={onClose}
          className="block mt-3 text-sm text-gray-500"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
