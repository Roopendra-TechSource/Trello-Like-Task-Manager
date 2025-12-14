import { Draggable } from "react-beautiful-dnd";
import dayjs from "dayjs";

export default function TaskCard({ task, index, onEdit }) {
  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onEdit(task)}
          className="bg-white p-3 mb-3 rounded shadow cursor-pointer hover:bg-gray-50"
        >
          <h3 className="font-semibold flex items-center gap-2">
  {task.title}
  {task.isDuplicate && (
    <span className="text-xs bg-yellow-300 px-2 rounded">
      Duplicate
    </span>
  )}
</h3>

          <p className="text-sm text-gray-600 mt-1">
            {task.description}
          </p>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>{task.priority}</span>
            <span>{dayjs(task.dueDate).format("DD MMM")}</span>
          </div>
        </div>
      )}
    </Draggable>
  );
}
