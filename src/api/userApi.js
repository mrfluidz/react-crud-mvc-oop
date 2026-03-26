// src/api/userApi.js
import axios from "axios";

const API_URL = "http://localhost:3001/users"; 

//  Get all users
export const getUsers = async () => {
  const response = await axios.get(API_URL);
  return response.data; // return array of users
};

//  Create a new user
export const createUser = async (userData) => {
  const response = await axios.post(API_URL, userData);
  return response.data; // return created user
};

//  Update an existing user
export const updateUser = async (id, userData) => {
  const response = await axios.put(`${API_URL}/${id}`, userData);
  return response.data; // return updated user
};

//  Delete a user
export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data; // return deleted user info
};