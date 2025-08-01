const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD
});

// Test connection to confirm everything's working
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Database connection failed:', err);
  } else {
    console.log(`✅ Connected to MySQL Database: ${process.env.DB_NAME}`);
    connection.release(); // always release the connection
  }
});

module.exports = pool.promise();
