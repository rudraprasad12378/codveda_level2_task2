import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  if (!username.trim()) {
    setUser(null);
    setError("");
    return;
  }

  const timer = setTimeout(() => {
    searchUser();
  }, 700);

  return () => clearTimeout(timer);
}, [username]);

const searchUser = async () => {
  if (!username.trim()) return;

  setLoading(true);
  setError("");

  try {
    const res = await axios.get(
      `https://api.github.com/users/${username}`
    );

    setUser(res.data);
  } catch {
    setUser(null);
    setError("User not found!");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="container">
      <h1>GitHub User Search</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub Username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => {
  if (e.key === "Enter") {
    searchUser();
  }
}}
        />

        <button onClick={searchUser}>Search</button>
      </div>

      {loading && <h2>Loading...</h2>}

      {error && <h2 style={{ color: "red" }}>{error}</h2>}

      {user && (
  <div className="card">
    <img src={user.avatar_url} alt={user.login} />

    <h2>{user.name || "No Name"}</h2>

    <p>@{user.login}</p>

    <p>{user.bio || "No bio available."}</p>

    <div className="info">
      <div>
        <h3>Followers</h3>
        <span>{user.followers}</span>
      </div>

      <div>
        <h3>Following</h3>
        <span>{user.following}</span>
      </div>

      <div>
        <h3>Repos</h3>
        <span>{user.public_repos}</span>
      </div>
    </div>

    <div style={{ marginTop: "20px" }}>
      <p>📍 {user.location || "Not Available"}</p>
      <p>🏢 {user.company || "Not Available"}</p>
      <p>📅 Joined: {new Date(user.created_at).toLocaleDateString()}</p>
    </div>

    <br />

    <a
      href={user.html_url}
      target="_blank"
      rel="noreferrer"
    >
      🔗 View GitHub Profile
    </a>
  </div>
)}
    </div>
  );
}

export default App;