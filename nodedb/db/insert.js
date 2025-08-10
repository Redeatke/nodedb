const sqlite3 = require('sqlite3').verbose();
let db = new sqlite3.Database('./users.db');
let sql = 'INSERT INTO users (first, last, email, password) VALUES ("John", "Doe", "example@gmail.com", "password123")';
db.run(sql,[], function(err) {
    if (err) {
        return console.error(err.message) }
    console.log(`Row ready ${this.lastID}`);
})
db.close();