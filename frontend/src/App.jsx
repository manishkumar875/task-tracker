import { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import Toast from "./components/Toast.jsx";
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    sort: "createdAt",
  });
  const [toast, setToast] = useState({ message: "", type: "" });

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2500);
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.sort) params.sort = filters.sort;

      const res = await getTasks(params);
      setTasks(res.data);
    } catch (err) {
      setError("Failed to load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTask) {
        const res = await updateTask(editingTask._id, formData);
        setTasks((prev) =>
          prev.map((t) => (t._id === editingTask._id ? res.data : t))
        );
        showToast("Task updated successfully");
        setEditingTask(null);
      } else {
        const res = await createTask(formData);
        setTasks((prev) => [res.data, ...prev]);
        showToast("Task added successfully");
      }
    } catch (err) {
      showToast(
        err.response?.data?.error || "Something went wrong",
        "error"
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      showToast("Task deleted");
    } catch (err) {
      showToast("Failed to delete task", "error");
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    try {
      const res = await updateTask(task._id, { ...task, status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.data : t)));
      showToast(`Marked as ${newStatus}`);
    } catch (err) {
      showToast("Failed to update status", "error");
    }
  };

  return (
    <div className="app">
      <Toast message={toast.message} type={toast.type} />

      <header className="app-header">
        <h1>Task Tracker</h1>
        <p>MERN Stack Task Management App</p>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={handleCreateOrUpdate}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <section className="task-section">
          <FilterBar filters={filters} onChange={setFilters} />

          {loading && <p className="loading">Loading tasks...</p>}
          {error && <p className="form-error">{error}</p>}

          {!loading && !error && (
            <TaskList
              tasks={tasks}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          )}
        </section>
      </main>
    </div>
  );
}
