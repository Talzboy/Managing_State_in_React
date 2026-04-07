/**
 * Storage utility functions for managing localStorage operations
 * These functions handle saving and loading tasks from browser localStorage
 */

const STORAGE_KEY = 'todoTasks';

/**
 * Load tasks from localStorage
 * @returns {Array} Array of tasks or empty array if none exist
 */
export const loadTasksFromStorage = () => {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    return storedTasks ? JSON.parse(storedTasks) : [];
  } catch (error) {
    console.error('Error loading tasks from storage:', error);
    return [];
  }
};

/**
 * Save tasks to localStorage
 * @param {Array} tasks - The array of tasks to save
 */
export const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to storage:', error);
  }
};
