import { Droppable } from "react-beautiful-dnd";
import TaskCard from "./TaskCard";

export default function Board({ status, tasks, onEdit }) {
  const filtered = tasks.filter((t) => t.status === status);

  return (
    <Droppable droppableId={status}>
      {(p) => (
        <div
          ref={p.innerRef}
          {...p.droppableProps}
          className="bg-gray-200 rounded p-4 min-h-[400px]"
        >
          <h2 className="font-semibold mb-4">{status}</h2>

          {filtered.length === 0 && (
            <p className="text-sm text-gray-500">No tasks</p>
          )}

          {filtered.map((task, index) => (
            <TaskCard
              key={task.id}
              task={task}
              index={index}
              onEdit={onEdit}
            />
          ))}

          {p.placeholder}
        </div>
      )}
    </Droppable>
  );
}
