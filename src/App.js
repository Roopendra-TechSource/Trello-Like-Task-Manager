import { useEffect, useState } from "react";
import { DragDropContext } from "react-beautiful-dnd";
import Navbar from "./components/Navbar";
import Board from "./components/Board";
import TaskModal from "./components/TaskModal";
import tasksData from "./data/tasks.json";
import { loadTasks, saveTasks } from "./utils/storage";
import Filters from "./components/Filters";

const STATUSES = ["To-Do", "In-Progress", "Completed"];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);
 
  const [filters, setFilters] = useState({});
const [sort, setSort] = useState("");


  useEffect(() => {
    const stored = loadTasks();
    if (stored && stored.length > 0) setTasks(stored);
    else setTasks(tasksData);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id.toString() === result.draggableId
          ? { ...t, status: result.destination.droppableId }
          : t
      )
    );
  };

  const saveTask = (data) => {
    if (activeTask?.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === activeTask.id ? { ...t, ...data } : t))
      );
    } else {
      setTasks((prev) => [
        ...prev,
        { ...data, id: Date.now(), createdAt: new Date() },
      ]);
    }
    setActiveTask(null);
  };

  const deleteTask = () => {
    if (window.confirm("Delete this task?")) {
      setTasks((prev) => prev.filter((t) => t.id !== activeTask.id));
      setActiveTask(null);
    }
  };

   const processedTasks = (() => {
  let list = [...tasks];

  if (filters.priority) {
    list = list.filter((t) => t.priority === filters.priority);
  }

  if (filters.status) {
    list = list.filter((t) => t.status === filters.status);
  }

  if (sort === "newest") {
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  if (sort === "oldest") {
    list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  if (sort === "due") {
    list.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }
  const map = {};
  list.forEach((t) => {
    const key = `${t.status}-${t.title.toLowerCase()}`;
    map[key] = (map[key] || 0) + 1;
  });

  return list.map((t) => ({
    ...t,
    isDuplicate: map[`${t.status}-${t.title.toLowerCase()}`] > 1,
  }));
})();


  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Navbar onAdd={() => setActiveTask({})} />

<Filters setFilters={setFilters} setSort={setSort} />

<div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
  {STATUSES.map((s) => (
    <Board
      key={s}
      status={s}
      tasks={processedTasks}
      onEdit={setActiveTask}
    />
  ))}
</div>


      {activeTask !== null && (
        <TaskModal
          task={activeTask.id ? activeTask : null}
          onClose={() => setActiveTask(null)}
          onSave={saveTask}
          onDelete={deleteTask}
        />
      )}
    </DragDropContext>
  );
}
