// src/controllers/userController.js

import * as userApi from "../api/userApi.js";
import { isRequired, isEmail, isUniqueEmail } from "../utils/validations.js";

// Get all users
export const getUsers = async (setUsers, setError) => {
  try {
    const users = await userApi.getUsers(); // Make sure this exists in your API
    setUsers(users);
    setError("");
  } catch (error) {
    setError(error.message);
  }
};

//Add or Update User
export const saveUser = async (userData, users, setUsers, setError, editingUser) => {
  try {
    // Validations
    if (!isRequired(userData.name) || !isRequired(userData.email)) {
      setError("Name and email are required");
      return;
    }

    if (!isEmail(userData.email)) {
      setError("Invalid email format");
      return;
    }

    if (!isUniqueEmail(userData.email, users, editingUser?.id)) {
      setError("Email already exists");
      return;
    }

    let updatedUser;

    if (editingUser) {
      // Update existing user
      updatedUser = await userApi.updateUser(editingUser.id, userData);
      setUsers(users.map(u => (u.id === editingUser.id ? updatedUser : u)));
    } else {
      // Add new user
      updatedUser = await userApi.createUser(userData);
      setUsers(prev => [...prev, updatedUser]);
    }

    setError("");
  } catch (error) {
    setError(error.message);
  }
};

// Delete User
export const deleteUser = async (id, users, setUsers, setError) => {
  try {
    await userApi.deleteUser(id); // Call API
    setUsers(users.filter(u => u.id !== id)); // Update state
    setError("");
  } catch (error) {
    setError(error.message);
  }
};