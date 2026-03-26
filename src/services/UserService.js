import axios from "axios";
const API_URL = "http://localhost:5000/users";

class UserService {
  getAll() { return axios.get(API_URL); }
  getById(id) { return axios.get(`${API_URL}/${id}`); }
  create(user) { return axios.post(API_URL, user); }
  update(id, user) { return axios.put(`${API_URL}/${id}`, user); }
  delete(id) { return axios.delete(`${API_URL}/${id}`); }
}

export default new UserService();