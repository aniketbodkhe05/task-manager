import { TaskFilter } from "../types";

type TaskControlsProps = {
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
  sortByPriority: boolean;
  setSortByPriority: (sortPriority: boolean) => void;
};

const TaskControls = ({
  filter,
  setFilter,
  sortByPriority,
  setSortByPriority
}: TaskControlsProps) => {
  return (
    <div className="flex items-center justify-between my-6">
      {/* Filter Tabs */}
      <div className="flex gap-3">
        <button
          className={`
            px-4 py-1.5 rounded-full text-sm border transition
            ${
              filter === "active"
                ? "bg-blue-600 text-white border-blue-600"
                : `
                  bg-white text-gray-600 border-gray-300 hover:bg-gray-100
                  dark:bg-slate-800 dark:text-gray-300 dark:border-slate-600 dark:hover:bg-slate-700
                `
            }
          `}
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button
          className={`
            px-4 py-1.5 rounded-full text-sm border transition
            ${
              filter === "done"
                ? "bg-blue-600 text-white border-blue-600"
                : `
                  bg-white text-gray-600 border-gray-300 hover:bg-gray-100
                  dark:bg-slate-800 dark:text-gray-300 dark:border-slate-600 dark:hover:bg-slate-700
                `
            }
          `}
          onClick={() => setFilter("done")}
        >
          Done
        </button>

        <button
          className={`
            px-4 py-1.5 rounded-full text-sm border transition
            ${
              filter === "all"
                ? "bg-blue-600 text-white border-blue-600"
                : `
                  bg-white text-gray-600 border-gray-300 hover:bg-gray-100
                  dark:bg-slate-800 dark:text-gray-300 dark:border-slate-600 dark:hover:bg-slate-700
                `
            }
          `}
          onClick={() => setFilter("all")}
        >
          All
        </button>
      </div>

      {/* Sort by Priority */}
      <label className="flex items-center gap-3 p-3 rounded-lg border border-gray-300 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition">
        <input
          type="checkbox"
          checked={sortByPriority}
          onChange={() => setSortByPriority(!sortByPriority)}
          className="h-4 w-4 accent-blue-600"
        />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
          Sort by Priority
        </span>
      </label>
    </div>
  );
};

export default TaskControls;
