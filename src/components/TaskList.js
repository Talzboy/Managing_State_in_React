import React, { useState } from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

/**
 * TaskList Component
 * Displays a list of tasks with filtering capabilities
 * 
 * Props:
 * - tasks: Array of task objects
 * - onEdit: Callback function to handle editing a task
 * - onDelete: Callback function to handle deleting a task
 * - onToggleComplete: Callback function to toggle task completion status
 */
const TaskList = ({ tasks, onEdit, onDelete, onToggleComplete }) => {
  // State for filtering tasks
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  // Calculate statistics
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="task-list-container">
      {/* Task statistics */}
      <div className="task-stats">
        <span className="stat">Total: {tasks.length}</span>
        <span className="stat active-stat">Active: {activeCount}</span>
        <span className="stat completed-stat">Completed: {completedCount}</span>
      </div>

      {/* Filter buttons */}
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Tasks
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {/* Display tasks or empty state message */}
      <div className="tasks">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>
              {tasks.length === 0
                ? 'No tasks yet. Add one to get started!'
                : `No ${filter === 'active' ? 'active' : filter === 'completed' ? 'completed' : ''} tasks.`}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
