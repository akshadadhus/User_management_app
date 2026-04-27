import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com/users';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Get all users with pagination
export const getUsers = async (limit = 10, skip = 0) => {
  try {
    const response = await api.get(`?limit=${limit}&skip=${skip}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Get single user
export const getUserById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Add new user
export const addUser = async (userData) => {
  try {
    const response = await api.post('/add', userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update user
export const updateUser = async (id, userData) => {
  try {
    const response = await api.put(`/${id}`, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete user
export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};