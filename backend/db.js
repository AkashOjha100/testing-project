const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST || "mydb",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "signupdb"
});

function connectWithRetry() {
  db.connect((err) => {
    if (err) {
      console.error("❌ MySQL not ready, retrying in 5s...");
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("✅ MySQL connected successfully");
    }
  });
}

connectWithRetry();

module.exports = db;

