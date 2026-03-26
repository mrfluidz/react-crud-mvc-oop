import { useState } from "react";
import { addUser } from "../controllers/userController";

export default function UserForm({ users, setUsers }) {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await addUser(formData, users, setUsers, setError);
    if (success) setFormData({ name: "", email: "" });
  };

  return (
    <div className="card">
      <h2>Add User</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />
        <button className="btn btn-primary" type="submit">
          Add User
        </button>
      </form>
    </div>
  );
}