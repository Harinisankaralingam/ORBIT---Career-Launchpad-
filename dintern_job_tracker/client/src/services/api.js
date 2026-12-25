import axios from 'axios';
export default axios.create({ baseURL: '/api', withCredentials: true });
export const message = e => e.response?.data?.message || 'Cannot reach the server';
