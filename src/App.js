import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { loadTasksFromStorage, saveTasksToStorage } from './utils/storageUtils';
import './App.css';

/**
 * App Component - Main application component
 * Manages the state of all tasks and handles CRUD operations
 * Integrates with localStorage for data persistence
 */
function App() {
  // State for tasks array
  const [tasks, setTasks] = useState([]);

  // State for tracking which task is being edited
  const [editingTask, setEditingTask] = useState(null);

  /**
   * Initialize tasks from localStorage on component mount
   * This runs once when the component first loads
   */
  useEffect(() => {
    const storedTasks = loadTasksFromStorage();
    setTasks(storedTasks);
  }, []);

  /**
   * Save tasks to localStorage whenever the tasks array changes
   * This ensures data persistence between sessions
   */
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  /**
   * Add a new task or update an existing task
   * @param {Object} taskData - Object with name and description
   */
  const handleAddOrUpdateTask = (taskData) => {
    if (editingTask) {
      // Update existing task
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingTask.id
            ? { ...task, ...taskData }
            : task
        )
      );
      setEditingTask(null);
    } else {
      // Add new task
      const newTask = {
        id: Date.now(), // Simple unique ID using timestamp
        name: taskData.name,
        description: taskData.description,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prevTasks) => [newTask, ...prevTasks]);
    }
  };

  /**
   * Delete a task by ID
   * @param {number} id - The ID of the task to delete
   */
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  /**
   * Toggle the completed status of a task
   * @param {number} id - The ID of the task to toggle
   */
  const handleToggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  /**
   * Set a task as the one being edited
   * @param {Object} task - The task to edit
   */
  const handleEditTask = (task) => {
    setEditingTask(task);
    // Scroll to form when editing
    const formElement = document.querySelector('.task-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /**
   * Cancel editing and clear the editing state
   */
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 My To-Do List</h1>
        <p className="app-subtitle">
          Manage your tasks efficiently with state management and localStorage persistence
        </p>
      </header>

      <main className="app-main">
        <div className="app-container">
          {/* Task Form Section */}
          <section className="form-section">
            <TaskForm
              onSubmit={handleAddOrUpdateTask}
              editingTask={editingTask}
              onCancelEdit={handleCancelEdit}
            />
          </section>

          {/* Task List Section */}
          <section className="list-section">
            <TaskList
              tasks={tasks}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggleComplete={handleToggleComplete}
            />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2026 React To-Do List Application | State Management Demo</p>
      </footer>
    </div>
  );
}

export default App;
