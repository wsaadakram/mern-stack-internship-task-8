# React Frontend for Task Manager API

This is a React frontend application that connects to your Express API backend for Task 8. It demonstrates how to fetch data from and send data to a backend API using the `fetch()` API.

## Features

- ✅ **Fetch Tasks (GET)**: Displays tasks from your Express API
- ✅ **Add Tasks (POST)**: Add new tasks via API calls
- ✅ **Modern UI**: Beautiful, responsive design with smooth animations
- ✅ **Error Handling**: Proper error states and user feedback
- ✅ **Loading States**: Visual feedback during API calls
- ✅ **Real-time Updates**: Tasks refresh automatically after adding new ones

## Prerequisites

- Node.js (v14 or higher)
- Your Express API server running on `http://localhost:5000`
- CORS enabled on your Express server

## Quick Start

### Option 1: Automatic Setup (Recommended)
Run the setup script to start both servers automatically:

**Windows:**
```bash
start-servers.bat
```

**Mac/Linux:**
```bash
chmod +x start-servers.sh
./start-servers.sh
```

### Option 2: Manual Setup

1. **Install React Dependencies**
   ```bash
   npm install
   ```

2. **Install Express Server Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Start Express Server**
   ```bash
   cd server
   npm start
   ```
   The server will start on `http://localhost:5000`

4. **Start React App** (in a new terminal)
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run dev` - Start development server and open browser

## Project Structure

```
react-todo-frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── AddTask.jsx     # Component for adding tasks
│   │   ├── AddTask.css     # Styles for AddTask
│   │   ├── TaskList.jsx    # Component for displaying tasks
│   │   └── TaskList.css    # Styles for TaskList
│   ├── App.jsx             # Main App component
│   ├── App.css             # Global styles
│   └── index.js            # Entry point
├── package.json            # Dependencies and scripts
├── webpack.config.js       # Webpack configuration
└── README.md              # This file
```

## API Integration

### Fetching Tasks (GET)
The `TaskList` component uses `useEffect` to fetch tasks from your API:

```javascript
const response = await fetch('http://localhost:5000/api/tasks');
const data = await response.json();
setTasks(data);
```

### Adding Tasks (POST)
The `AddTask` component sends new tasks to your API:

```javascript
const response = await fetch('http://localhost:5000/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ text: taskText.trim() }),
});
```

## Features Explained

### 1. Task List Component
- Fetches tasks on component mount
- Displays loading spinner while fetching
- Shows error message if API is unavailable
- Refreshes when new tasks are added
- Empty state when no tasks exist

### 2. Add Task Component
- Form validation for empty inputs
- Loading state during submission
- Success/error feedback
- Automatic form reset on success
- Triggers task list refresh

### 3. Modern Styling
- Gradient background
- Glass-morphism effects
- Smooth animations and transitions
- Responsive design for mobile devices
- Professional color scheme

## Troubleshooting

### Common Issues

1. **"Failed to fetch tasks" Error**
   - Ensure your Express server is running on port 5000
   - Check that CORS is enabled: `app.use(cors())`
   - Verify your API endpoint is `/api/tasks`

2. **Tasks Not Updating After Adding**
   - The app automatically refreshes after adding tasks
   - Check browser console for any errors
   - Ensure your POST endpoint returns the new task

3. **Styling Issues**
   - Make sure all CSS files are properly imported
   - Check that webpack is processing CSS files correctly

## API Requirements

Your Express server should have:

```javascript
// GET /api/tasks - Returns array of tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks); // Array of task objects
});

// POST /api/tasks - Adds new task
app.post('/api/tasks', (req, res) => {
  const { text } = req.body;
  const newTask = { id: Date.now(), text };
  tasks.push(newTask);
  res.json(newTask); // Return the new task
});

// Enable CORS
const cors = require('cors');
app.use(cors());
```

## Technologies Used

- **React 18** - Frontend framework
- **Webpack 5** - Module bundler
- **Babel** - JavaScript transpiler
- **CSS3** - Modern styling with animations
- **Fetch API** - HTTP requests
- **ES6+** - Modern JavaScript features

## Development Notes

- Uses JSX (not TSX) as requested
- Implements proper error handling
- Follows React best practices
- Responsive design works on all screen sizes
- Clean, maintainable code structure

---

**Task 8 Complete!** 🎉

This frontend successfully demonstrates:
- Fetching data from Express API
- Sending data to Express API
- Modern React patterns and hooks
- Professional UI/UX design
