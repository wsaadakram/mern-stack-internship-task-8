import React, { useState } from 'react';
import { API_ENDPOINTS } from '../config/api';
import './AddTask.css';

const AddTask = ({ onTaskAdded }) => {
  const [taskText, setTaskText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!taskText.trim()) {
      setError('Please enter a task description');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch(API_ENDPOINTS.TASKS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: taskText.trim() }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newTask = await response.json();
      
      // Clear the form
      setTaskText('');
      setSuccess(true);
      
      // Notify parent component that a task was added
      onTaskAdded(newTask);
      
      // Clear success message after 2 seconds
      setTimeout(() => setSuccess(false), 2000);
      
    } catch (err) {
      setError('Failed to add task. Make sure your Express server is running on port 5000.');
      console.error('Error adding task:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setTaskText(e.target.value);
    if (error) setError(null);
  };

  return (
    <div className="add-task-container">
      <h2>Add New Task</h2>
      
      <form onSubmit={handleSubmit} className="add-task-form">
        <div className="input-group">
          <input
            type="text"
            value={taskText}
            onChange={handleInputChange}
            placeholder="Enter your task description..."
            className={`task-input ${error ? 'error' : ''}`}
            disabled={isSubmitting}
          />
          <button
            type="submit"
            disabled={isSubmitting || !taskText.trim()}
            className={`submit-button ${isSubmitting ? 'loading' : ''}`}
          >
            {isSubmitting ? (
              <>
                <span className="button-spinner"></span>
                Adding...
              </>
            ) : (
              <>
                ➕ Add Task
              </>
            )}
          </button>
        </div>
        
        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}
        
        {success && (
          <div className="success-message">
            <span className="success-icon">✅</span>
            Task added successfully!
          </div>
        )}
      </form>
    </div>
  );
};

export default AddTask;
