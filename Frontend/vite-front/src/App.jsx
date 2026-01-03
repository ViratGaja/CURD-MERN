import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  const handleSubmit = async () => {
    if (editId) {
      await axios.put(`http://localhost:5000/update/${editId}`, { name, email });
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/create", { name, email });
    }
    setName("");
    setEmail("");
    fetchUsers();
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/delete/${id}`);
    fetchUsers();
  };

  return (
    <div className="container">
      <h2 className="title">MERN CRUD</h2>

      <div className="form-group">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" onClick={handleSubmit}>
        {editId ? "Update" : "Create"}
      </button>

      <div className="user-list">
        {users.map((user) => (
          <div className="user-card" key={user._id}>
            <div className="user-info">
              <p><b>{user.name}</b></p>
              <p>{user.email}</p>
            </div>

            <div className="user-actions">
              <button
                className="btn btn-edit"
                onClick={() => handleEdit(user)}
              >
                Edit
              </button>
              <button
                className="btn btn-delete"
                onClick={() => handleDelete(user._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
