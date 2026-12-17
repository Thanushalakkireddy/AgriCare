import axios from 'axios';

// Base URL is injected from mobile/.env via EXPO_PUBLIC_API_URL.
// Use your computer's LAN IP (e.g. http://192.168.x.x:5000/api), NOT localhost.
const baseURL = process.env.EXPO_PUBLIC_API_URL || 'http://10.26.38.180:5000/api';

const api = axios.create({
  baseURL,
  timeout: 60000,
  headers: { Accept: 'application/json' }
});

// Human-friendly network error messages for on-device usage.
export function apiError(error) {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (error?.message === 'Network Error')
    return `Cannot reach the backend at ${baseURL}. Ensure the server is running and your phone is on the same Wi-Fi network.`;
  return error?.message || 'Something went wrong. Please try again.';
}

export { baseURL };
export default api;
