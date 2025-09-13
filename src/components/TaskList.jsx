import React, { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../config/api';
import './TaskList.css';

const TaskList = ({ onTaskAdded }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_ENDPOINTS.TASKS);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks. Make sure your Express server is running on port 5000.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [onTaskAdded]);

  const handleRefresh = () => {
    fetchTasks();
  };

  if (loading) {
    return (
      <div className="task-list-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="task-list-container">
        <div className="error-message">
          <h3>⚠️ Error</h3>
          <p>{error}</p>
          <button onClick={handleRefresh} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h2>Your Tasks</h2>
        <button onClick={handleRefresh} className="refresh-button" title="Refresh tasks">
          🔄
        </button>
      </div>
      
      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No tasks yet</h3>
          <p>Add your first task using the form above!</p>
        </div>
      ) : (
        <div className="tasks-grid">
          {tasks.map((task, index) => (
            <div key={task.id || index} className="task-card">
              <div className="task-content">
                <span className="task-text">{task.text}</span>
                <span className="task-id">#{task.id || index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
