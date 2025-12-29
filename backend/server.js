const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Save user
app.post("/save", (req, res) => {
  const { id, name, phone } = req.body;

  const sql = "INSERT INTO users (name, phone) VALUES (?, ?)";
  db.query(sql, [name, phone], (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send("Data saved");
    }
  });
});

// Get all users
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) {
      console.error("SELECT error:", err);
      return res.status(500).json(err);
    }
    console.log("Fetched users:", result); // 👈 DEBUG
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
