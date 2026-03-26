import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../controllers/userController";
import UserForm from "./UserForm";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    getUsers(setUsers, setError);
  }, []);

  return (
    <div className="container">
      <h2>{editingUser ? "Update" : "Add"} User</h2>

      <UserForm
        users={users}
        setUsers={setUsers}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />
      <hr></hr>
      {error && <p className="error">{error}</p>}
      <h2>Users</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id || index}>
              <td>{user.id || index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button className="btn btn-secondary margin-right-10" onClick={() => setEditingUser(user)}>Edit</button>
                <button className="btn btn-error margin-right-10" onClick={() => deleteUser(user.id, users, setUsers, setError)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}