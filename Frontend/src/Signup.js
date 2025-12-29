import React, { useState } from "react";

function Signup({ goToData }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const saveData = async () => {
    await fetch("http://localhost:5000/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, phone })
    });

    alert("Data Saved");
    setId("");
    setName("");
    setPhone("");
  };

  return (
    <div>
      <h2>Signup Page</h2>

      <input placeholder="ID" value={id} onChange={e => setId(e.target.value)} />
      <br />

      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <br />

      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
      <br /><br />

      <button onClick={saveData}>Save</button>
      <button onClick={goToData}>Show Data</button>
    </div>
  );
}

export default Signup;
