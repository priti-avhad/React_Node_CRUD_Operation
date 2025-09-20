// db.js
const mysql = require("mysql2/promise");
require("dotenv").config();

let conn;

(async () => {
  conn = await mysql.createConnection({
    host: process.env.dbhost,
    user: process.env.dbuser,
    password: process.env.dbpass,
    database: process.env.dbname,
  });
  console.log("Database connected");
})();

module.exports = {
  query: (...args) => conn.query(...args),
};
