import { useState, useRef } from "react";
import { toast } from "react-toastify";
import { NewTaskInput, Priority } from "../types";
import Card from "./ui/Card";
import Button from "./ui/Button";

type TaskFormProps = {
  onSubmit: (task: NewTaskInput) => void;
};

const TaskForm = ({ onSubmit }: TaskFormProps) => {
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState<Priority | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = taskName.trim();

    if (!trimmedName) {
      toast.error("Task name is required");
      return;
    }

    if (!priority) {
      toast.error("Please select a priority");
      return;
    }

    onSubmit({ name: trimmedName, priority });

    setTaskName("");
    setPriority(null);
    inputRef.current?.focus();
  };

  return (
    <Card className="mb-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-md">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Add New Task
      </h2>

      <form className="flex gap-2 items-center" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          name="task-name"
          type="text"
          placeholder="Enter task here..."
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
          className="flex-1 h-10 px-3 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700
            text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500transition"
        />

        <select
          name="priority"
          value={priority ?? ""}
          onChange={(event) =>
            setPriority((event.target.value as Priority) || null)
          }
          className="h-10 px-3 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        >
          <option value="">Select priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <Button variant="primary" type="submit" className="h-10">
          Add Task
        </Button>
      </form>
    </Card>
  );
};

export default TaskForm;
