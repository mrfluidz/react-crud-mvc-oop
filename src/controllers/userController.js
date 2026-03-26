import * as userApi from "../api/userApi.js";
import { isRequired, isEmail, isUniqueEmail } from "../utils/validations.js";

// GET USERS
export const getUsers = async (setUsers, setError) => {
  try {
    const users = await userApi.fetchUsers();
    setUsers(users);
  } catch (error) {
    setError(error.message);
  }
};

// ADD USER
export const addUser = async (userData, users, setUsers, setError) => {
  try {
    // Validations
    if (!isRequired(userData.name) || !isRequired(userData.email)) {
      setError("Name and email are required");
      return false;
    }

    if (!isEmail(userData.email)) {
      setError("Invalid email format");
      return false;
    }

    if (!isUniqueEmail(userData.email, users)) {
      setError("Email already exists");
      return false;
    }

    // Call service
    const newUser = await userApi.createUser(userData);

    // Update state
    setUsers(prev => [...prev, newUser]);
    setError("");
    return true;
  } catch (error) {
    setError(error.message);
    return false;
  }
};