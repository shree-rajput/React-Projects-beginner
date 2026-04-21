import React, { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const response = await fetch("http://localhost:3000/user");
      const data = await response.json();
      setUsers(data.user); // <--- Important Fix
      console.log(data.user); // <--- Important Fix
      setLoading(false);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>User List</h1>

      <ul>
        <li>
          <b>Name</b>
        </li>
        <li>
          <b>Age</b>
        </li>
        <li>
          <b>Email</b>
        </li>
      </ul>

      {!loading ? (
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              {user.name} - {user.age} - {user.email}
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default UserList;
