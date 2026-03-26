import { useEffect, useState } from "react";
import { getUsers } from "../controllers/userController";
import UserForm from "./UserForm";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers(setUsers, setError);
  }, []);

  return (
    <div className="container">
      <h2>User List</h2>

      <UserForm users={users} setUsers={setUsers} />

      {error && <p className="error">{error}</p>}

      <ul>
        {users.map(user => (
          <li key={user.id} className="card">
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}