import { useEffect, useState } from "react";
import { supabase } from "./services/supabase";
import Navbar from "./components/Navbar";
import UserTable from "./components/UserTable";
import SearchBar from "./components/SearchBar";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      setError(error.message);
      setUsers([]);
      setFilteredUsers([]);
    } else {
      setUsers(data);
      setFilteredUsers(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (value) => {
    const keyword = value.toLowerCase();

    const filtered = users.filter((user) =>
      Object.values(user).some((item) =>
        String(item).toLowerCase().includes(keyword)
      )
    );

    setFilteredUsers(filtered);
  };

  return (
    <div className="container">
      <Navbar />

      <div className="content">

        <div className="top-bar">
          <SearchBar onSearch={handleSearch} />

          <button
            className="refresh-btn"
            onClick={fetchUsers}
          >
            Refresh
          </button>
        </div>

        {loading && <Loading />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <UserTable users={filteredUsers} />
        )}

      </div>
    </div>
  );
}

export default App;