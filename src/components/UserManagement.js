import React, { useState } from "react";

const initialUsers = [
  { id: 1, name: "Officer Alice", email: "alice@example.com", role: "Patrol" },
  { id: 2, name: "Officer Bob", email: "bob@example.com", role: "Investigation" },
];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [formData, setFormData] = useState({ name: "", email: "", role: "" });
  const [editId, setEditId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddUser = () => {
    if (!formData.name || !formData.email || !formData.role) return alert("Fill all fields");

    if (editId !== null) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editId ? { ...formData, id: editId } : u))
      );
      setEditId(null);
    } else {
      setUsers((prev) => [
        ...prev,
        { ...formData, id: Date.now() },
      ]);
    }

    setFormData({ name: "", email: "", role: "" });
  };

  const handleEditUser = (user) => {
    setFormData({ name: user.name, email: user.email, role: user.role });
    setEditId(user.id);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("Delete this user?"))
      setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div>
      <h2>User Management</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          style={{ marginRight: 10 }}
        />
        <input
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          style={{ marginRight: 10 }}
        />
        <input
          placeholder="Role"
          name="role"
          value={formData.role}
          onChange={handleInputChange}
          style={{ marginRight: 10 }}
        />
        <button onClick={handleAddUser}>
          {editId !== null ? "Update User" : "Add User"}
        </button>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#667eea", color: "white" }}>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} style={{ borderBottom: "1px solid #ccc" }}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => handleEditUser(user)}>Edit</button>
                <button
                  onClick={() => handleDeleteUser(user.id)}
                  style={{ marginLeft: 10, color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={4} style={{ padding: 20, textAlign: "center" }}>
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
