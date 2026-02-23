import { useState } from "react";
import TaskForm from "./components/TaskForm.js";
import TaskList from "./components/TaskList.js";
import TaskStats from "./components/TaskStats";
import TaskControls from "./components/TaskControls";
import Card from "./components/ui/Card.js";
import Button from "./components/ui/Button.js";
import LoadingSpinner from "./components/ui/LoadingSpinner.js";
import ErrorMessage from "./components/ui/ErrorMessage.js";

import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import useDarkMode from "./hooks/useDarkMode.js";
import useTasks from "./hooks/useTasks.js";
import { useAuth } from "./contexts/AuthContext";

import Login from "./components/Login";
import Register from "./components/Register";

import { Task, TaskFilter, User } from "./types";

const PRIORITY_ORDER: Record<"high" | "medium" | "low", number> = {
  high: 1,
  medium: 2,
  low: 3
};

/* =========================
   ROOT APP
========================= */
const App = () => {
  const { isDark, toggle } = useDarkMode();
  const { user, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(true);

  if (!user) {
    return showLogin ? (
      <Login onToggleForm={() => setShowLogin(false)} />
    ) : (
      <Register onToggleForm={() => setShowLogin(true)} />
    );
  }

  return (
    <AuthenticatedApp
      user={user}
      logout={logout}
      isDark={isDark}
      toggle={toggle}
    />
  );
};

/* =========================
   AUTHENTICATED APP
========================= */
type AuthenticatedAppProps = {
  user: User;
  logout: () => void;
  isDark: boolean;
  toggle: () => void;
};

const AuthenticatedApp = ({
  user,
  logout,
  isDark,
  toggle
}: AuthenticatedAppProps) => {
  const {
    tasks,
    loading,
    error,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    refetch
  } = useTasks();

  const { width, height } = useWindowSize();

  const [showConfetti, setShowConfetti] = useState(false);
  const [filter, setFilter] = useState<TaskFilter>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortByPriority, setSortByPriority] = useState(false);

  const handleToggle = async (id: number) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    await toggleTask(id);

    if (!task.done) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  const handleDelete = async (id: number) => {
    const isConfirmed = confirm("Are you sure you want to delete this task?");
    if (!isConfirmed) return;

    await deleteTask(id);
    toast.info("Task deleted successfully");
  };

  const handleEditTask = async (id: number, updates: Partial<Task>) => {
    await updateTask(id, updates);
    toast.success("Task updated successfully");
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active" && task.done) return false;
    if (filter === "done" && !task.done) return false;

    if (
      searchQuery &&
      !task.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  const displayedTasks = sortByPriority
    ? [...filteredTasks].sort(
        (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      )
    : filteredTasks;

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-slate-900 transition-colors">
      <ToastContainer position="top-right" autoClose={2000} />
      {showConfetti && <Confetti width={width} height={height} />}

      {/* Header */}
      <header className="bg-blue-500 dark:bg-blue-800 text-white p-6 transition-colors">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Task Manager</h1>
            <p className="text-sm mt-1">Welcome, {user.name}!</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={toggle}>
              {isDark ? "☀️" : "🌙"}
            </Button>
            <Button variant="secondary" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-2xl mx-auto my-8 px-4">
        <TaskForm onSubmit={addTask} />

        <TaskStats tasks={tasks} />

        <TaskControls
          filter={filter}
          setFilter={setFilter}
          sortByPriority={sortByPriority}
          setSortByPriority={setSortByPriority}
        />

        {/* Search */}
        <div className="flex justify-center my-4">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md px-4 py-2 rounded-lg border dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tasks */}
        <Card className="mb-6 dark:border-slate-600 bg-white dark:bg-slate-800 text-gray-900">
          <h2 className="text-xl font-bold mb-4 dark:text-white flex gap-2">
            My Tasks {!loading && `(${displayedTasks.length})`}
            <a className="cursor-pointer" onClick={refetch}>
              🔄
            </a>
          </h2>

          {error && <ErrorMessage message={error} />}

          {loading ? (
            <LoadingSpinner message="Loading tasks..." />
          ) : displayedTasks.length > 0 ? (
            <TaskList
              tasks={displayedTasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEditTask}
            />
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>No tasks match the current filter.</p>
            </div>
          )}
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-black text-white p-4 text-center">
        Copyright &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
