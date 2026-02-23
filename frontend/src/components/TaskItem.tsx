import { useState } from "react";
import { Priority, Task } from "../types";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

type TaskItemProps = {
  task: Task;
  onToggle: (taskId: number) => void;
  onDelete: (taskId: number) => void;
  onEdit: (taskId: number, updatedData: Partial<Task>) => void;
};

const TaskItem = ({ task, onToggle, onDelete, onEdit }: TaskItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(task.name);
  const [editedPriority, setEditedPriority] = useState<Priority>(task.priority);

  const handleSave = () => {
    onEdit(task.id, {
      name: editedName.trim(),
      priority: editedPriority
    });
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between rounded-xl bg-gray-100 dark:bg-slate-700 px-5 py-3 border border-gray-200 dark:border-slate-600 transition-colors">
      {/* Left side */}
      <div className="flex items-center gap-3">
        {isEditing ? (
          <>
            <input
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              className="rounded-md px-3 py-1.5 text-sm border border-gray-300 dark:border-slate-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />

            <select
              value={editedPriority}
              onChange={(e) => setEditedPriority(e.target.value as Priority)}
              className="rounded-md px-2 py-1.5 text-sm border border-gray-300 dark:border-slate-500 bg-white text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </>
        ) : (
          <>
            <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
              {task.name}
            </span>

            <Badge priority={task.priority} />
          </>
        )}
      </div>

      {/* Right side buttons */}
      <div className="flex gap-2">
        {isEditing ? (
          <>
            <Button variant="primary" onClick={handleSave}>
              Save
            </Button>
            <Button variant="secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
            <Button onClick={() => onToggle(task.id)}>Done</Button>
            <Button variant="danger" onClick={() => onDelete(task.id)}>
              Delete
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
