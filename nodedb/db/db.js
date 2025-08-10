const sqlite3 = require('sqlite3').verbose();
let db = new sqlite3.Database('./users.db');
module.exports = db; // Export the database connection