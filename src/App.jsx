import React, { useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTaskAdded = (newTask) => {
    // Trigger a refresh of the task list
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>📝 Task Manager</h1>
          <p>Connect your React frontend to Express API</p>
        </div>
      </header>
      
      <main className="app-main">
        <div className="container">
          <AddTask onTaskAdded={handleTaskAdded} />
          <TaskList key={refreshTrigger} onTaskAdded={refreshTrigger} />
        </div>
      </main>
      
      <footer className="app-footer">
        <p>Built with React & Express API | Task 8</p>
      </footer>
    </div>
  );
}

export default App;
