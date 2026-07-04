export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const priorityClass = `priority-${task.priority}`;
  const statusClass = `status-${task.status}`;

  return (
    <div className={`task-card ${priorityClass}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`badge ${statusClass}`}>{task.status}</span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span className={`badge-priority ${priorityClass}`}>
          {task.priority} priority
        </span>
        {task.dueDate && (
          <span className="due-date">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button className="btn btn-sm" onClick={() => onToggleStatus(task)}>
          {task.status === "completed" ? "Mark Pending" : "Mark Complete"}
        </button>
        <button className="btn btn-sm btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button
          className="btn btn-sm btn-delete"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
