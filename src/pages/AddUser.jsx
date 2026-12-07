import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function AddUser() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) {
      setError("Name and username are required.");
      return;
    }
    setLoading(true);
    await axios.post(API_URL, { name, username, email });
    navigate("/");
  };

  return (
    <div className="page form-page">
      <div className="form-card">
        <div className="form-card-header">
          <span className="form-icon">👤</span>
          <h1>Add New User</h1>
          <p className="form-subtitle">Fill in the details to create a new user.</p>
        </div>

        {error && <p className="form-error">⚠️ {error}</p>}

        <form className="user-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="e.g. John Doe"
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
                placeholder="johndoe"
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
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving…" : "✅ Save User"}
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

export default AddUser;
