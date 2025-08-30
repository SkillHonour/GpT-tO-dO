<li className={task.done ? "done" : ""}>
  <span>{task.text}</span>
  <div className="task-buttons">
    <button className="edit-btn" onClick={() => handleEdit(task.id)}>✏️ Edit</button>
    <button className="delete-btn" onClick={() => handleDelete(task.id)}>🗑️ Delete</button>
  </div>
</li>
