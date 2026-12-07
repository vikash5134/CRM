import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const getInitials = (name) =>
  name ? name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase() : "?";

const avatarColors = [
  "#7c3aed","#3b82f6","#10b981","#f59e0b","#ef4444",
  "#ec4899","#06b6d4","#8b5cf6","#14b8a6","#f97316",
];

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    axios.get(API_URL).then((res) => {
      setUsers(res.data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setDeletingId(id);
    await axios.delete(`${API_URL}/${id}`);
    setUsers(users.filter((u) => u.id !== id));
    setDeletingId(null);
  };

  if (loading) return (
    <div className="loading-wrap">
      <div className="spinner" />
      <p>Loading users…</p>
    </div>
  );

  return (
    <div className="page">
      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <div>
            <p className="stat-value">{users.length}</p>
            <p className="stat-label">Total Users</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">✅</span>
          <div>
            <p className="stat-value">{users.length}</p>
            <p className="stat-label">Active</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🌐</span>
          <div>
            <p className="stat-value">{users.filter(u => u.email).length}</p>
            <p className="stat-label">With Email</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p className="page-subtitle">Manage your users — add, edit or remove them.</p>
        </div>
        <Link to="/add" className="btn btn-primary">＋ Add User</Link>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Username</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={user.id} className={deletingId === user.id ? "row-deleting" : ""}>
                <td className="td-id">{user.id}</td>
                <td>
                  <div className="user-cell">
                    <div
                      className="avatar"
                      style={{ background: avatarColors[i % avatarColors.length] }}
                    >
                      {getInitials(user.name)}
                    </div>
                    <span className="user-name">{user.name}</span>
                  </div>
                </td>
                <td><span className="badge">@{user.username}</span></td>
                <td className="td-email">{user.email ?? "—"}</td>
                <td className="actions">
                  <Link to={`/edit/${user.id}`} state={{ user }} className="btn btn-edit">
                    ✏️ Edit
                  </Link>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(user.id)}
                    disabled={deletingId === user.id}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserList;
