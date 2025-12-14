export default function Filters({ setFilters, setSort }) {
  return (
    <div className="flex flex-wrap gap-3 p-4 bg-white border-b">
      <select
        onChange={(e) =>
          setFilters((f) => ({ ...f, priority: e.target.value }))
        }
        className="p-2 border rounded"
      >
        <option value="">All Priorities</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select
        onChange={(e) =>
          setFilters((f) => ({ ...f, status: e.target.value }))
        }
        className="p-2 border rounded"
      >
        <option value="">All Status</option>
        <option>To-Do</option>
        <option>In-Progress</option>
        <option>Completed</option>
      </select>

      <select
        onChange={(e) => setSort(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="">No Sorting</option>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="due">Closest Due Date</option>
      </select>
    </div>
  );
}
