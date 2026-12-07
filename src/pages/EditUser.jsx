import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function EditUser() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState(state?.user?.name ?? "");
  const [username, setUsername] = useState(state?.user?.username ?? "");
  const [email, setEmail] = useState(state?.user?.email ?? "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) {
      setError("Name and username are required.");
      return;
    }
    setLoading(true);
    await axios.put(`${API_URL}/${id}`, { name, username, email });
    navigate("/");
  };

  return (
    <div className="page form-page">
      <div className="form-card">
        <div className="form-card-header">
          <span className="form-icon">✏️</span>
          <h1>Edit User</h1>
          <p className="form-subtitle">Update the details for user <strong>#{id}</strong>.</p>
        </div>

        {error && <p className="form-error">⚠️ {error}</p>}

        <form className="user-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(""); }}
            />
          </div>

          <div className="input-group">
            <label>Username</label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">@</span>
              <input
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(""); }}
                className="has-prefix"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email <span className="optional">(optional)</span></label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Updating…" : "💾 Update User"}
            </button>
            <button type="button" className="btn btn-cancel" onClick={() => navigate("/")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditUser;
