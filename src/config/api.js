// API Configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-api-backend.netlify.app/api'  // Replace with your actual API URL
  : 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  TASKS: `${API_BASE_URL}/tasks`,
  HEALTH: `${API_BASE_URL}/health`
};

export default API_BASE_URL;

