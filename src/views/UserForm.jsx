import { useState, useEffect } from "react";
import { saveUser } from "../controllers/userController";

export default function UserForm({ users, setUsers, editingUser, setEditingUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [editingUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveUser({ name, email }, users, setUsers, setError, editingUser);
    setEditingUser(null);
    setName("");
    setEmail("");
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button type="submit" className="btn btn-primary margin-right-10">
          Save
        </button>
        <button
          type="button"
          className="btn btn-cancel"
          onClick={() => {
            setName("");
            setEmail("");
            setError("");
            setEditingUser(null);
          }}
        >
          Clear
        </button>
      </form>
    </div>
  );
}