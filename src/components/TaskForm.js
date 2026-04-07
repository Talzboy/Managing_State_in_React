import React, { useState, useEffect } from 'react';
import './TaskForm.css';

/**
 * TaskForm Component
 * Handles form for adding new tasks and editing existing tasks
 * Includes form validation
 * 
 * Props:
 * - onSubmit: Callback function to handle form submission
 * - editingTask: Task object if editing, null if adding new task
 * - onCancelEdit: Callback function to cancel editing
 */
const TaskForm = ({ onSubmit, editingTask, onCancelEdit }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  // Validation error state
  const [errors, setErrors] = useState({
    name: '',
    description: '',
  });

  // Populate form with task data when editing
  useEffect(() => {
    if (editingTask) {
      setFormData({
        name: editingTask.name,
        description: editingTask.description,
      });
    } else {
      setFormData({
        name: '',
        description: '',
      });
    }
    setErrors({ name: '', description: '' });
  }, [editingTask]);

  /**
   * Validate form fields
   * Ensures both name and description are filled
   * @returns {boolean} True if form is valid
   */
  const validateForm = () => {
    const newErrors = { name: '', description: '' };
    let isValid = true;

    // Check if name is empty
    if (!formData.name.trim()) {
      newErrors.name = 'Task name is required';
      isValid = false;
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Task name must be at least 3 characters';
      isValid = false;
    }

    // Check if description is empty
    if (!formData.description.trim()) {
      newErrors.description = 'Task description is required';
      isValid = false;
    } else if (formData.description.trim().length < 5) {
      newErrors.description = 'Task description must be at least 5 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  /**
   * Handle input field changes
   * Updates form state as user types
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  /**
   * Handle form submission
   * Validates form and calls onSubmit callback
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Pass task data to parent component
      onSubmit({
        name: formData.name.trim(),
        description: formData.description.trim(),
      });

      // Reset form
      setFormData({ name: '', description: '' });
      setErrors({ name: '', description: '' });
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>

      {/* Task Name Input */}
      <div className="form-group">
        <label htmlFor="name">Task Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter task name"
          className={errors.name ? 'input-error' : ''}
          aria-describedby={errors.name ? 'name-error' : ''}
        />
        {errors.name && (
          <span id="name-error" className="error-message">
            {errors.name}
          </span>
        )}
      </div>

      {/* Task Description Input */}
      <div className="form-group">
        <label htmlFor="description">Task Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Enter task description"
          rows="4"
          className={errors.description ? 'input-error' : ''}
          aria-describedby={errors.description ? 'description-error' : ''}
        />
        {errors.description && (
          <span id="description-error" className="error-message">
            {errors.description}
          </span>
        )}
      </div>

      {/* Form Action Buttons */}
      <div className="form-actions">
        <button type="submit" className="btn btn-submit">
          {editingTask ? 'Update Task' : 'Add Task'}
        </button>
        {editingTask && (
          <button
            type="button"
            className="btn btn-cancel"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
