import { Task } from "../types";

type TaskStatsProps = {
  tasks: Task[];
};

const TaskStats = ({ tasks }: TaskStatsProps) => {
  const total = tasks.length;
  const active = tasks.filter((t) => !t.done).length;
  const done = tasks.filter((t) => t.done).length;

  return (
    <div className="flex justify-center gap-6 my-8">
      {/* TOTAL */}
      <div className="w-32 h-24 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-xl shadow-md dark:shadow-lg flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
          {total}
        </span>
        <span className="text-xs tracking-widest text-gray-600 dark:text-gray-400 mt-1">
          TOTAL
        </span>
      </div>

      {/* ACTIVE */}
      <div className="w-32 h-24 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-xl shadow-md dark:shadow-lg flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
          {active}
        </span>
        <span className="text-xs tracking-widest text-gray-600 dark:text-gray-400 mt-1">
          ACTIVE
        </span>
      </div>

      {/* DONE */}
      <div className="w-32 h-24 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-xl shadow-md dark:shadow-lg flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-green-600 dark:text-green-400">
          {done}
        </span>
        <span className="text-xs tracking-widest text-gray-600 dark:text-gray-400 mt-1">
          DONE
        </span>
      </div>
    </div>
  );
};

export default TaskStats;
