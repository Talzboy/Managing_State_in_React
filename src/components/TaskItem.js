import React from 'react';
import './TaskItem.css';

/**
 * TaskItem Component
 * Displays a single task with options to edit, delete, or mark as completed
 * 
 * Props:
 * - task: Task object with id, name, description, and completed status
 * - onEdit: Callback function to handle editing a task
 * - onDelete: Callback function to handle deleting a task
 * - onToggleComplete: Callback function to toggle task completion status
 */
const TaskItem = ({ task, onEdit, onDelete, onToggleComplete }) => {
  // Handle delete button click with confirmation
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the task "${task.name}"?`)) {
      onDelete(task.id);
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : 'active'}`}>
      <div className="task-content">
        {/* Checkbox to mark task as completed */}
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          aria-label={`Mark "${task.name}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        
        <div className="task-details">
          {/* Task name - crossed out if completed */}
          <h3 className="task-name">{task.name}</h3>
          
          {/* Task description */}
          <p className="task-description">{task.description}</p>
        </div>
      </div>

      {/* Action buttons for edit and delete */}
      <div className="task-actions">
        <button
          className="btn btn-edit"
          onClick={() => onEdit(task)}
          aria-label={`Edit task "${task.name}"`}
        >
          Edit
        </button>
        <button
          className="btn btn-delete"
          onClick={handleDelete}
          aria-label={`Delete task "${task.name}"`}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
