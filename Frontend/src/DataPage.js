import React, { useEffect, useState } from "react";

function DataPage({ goBack }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return (
    <div>
      <h2>Saved Data</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={goBack}>Go Back</button>
    </div>
  );
}

export default DataPage;
