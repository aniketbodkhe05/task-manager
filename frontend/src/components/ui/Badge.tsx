import { Priority } from "../../types";

const PRIORITY_STYLES: Record<Priority, string> = {
  low: "bg-green-100 text-green-600",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-600"
};

type BadgeProps = {
  priority: Priority;
};

const Badge = ({ priority }: BadgeProps) => (
  <span
    className={`px-2 py-1 rounded text-xs font-bold ${PRIORITY_STYLES[priority]}`}
  >
    {priority.charAt(0).toUpperCase() + priority.slice(1)}
  </span>
);

export default Badge;
