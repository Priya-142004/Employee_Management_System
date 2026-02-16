const db = require('../config/db');

/* =========================
   ADD USER
========================= */
exports.addUser = (user, callback) => {

    const sql = `
        INSERT INTO users 
        (id, name, password, gender, city, dob, role)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        user.id,
        user.name,
        user.password,
        user.gender,
        user.city,
        user.dob,
        user.role
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.log("DB ERROR [addUser] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   LOGIN USER
========================= */
exports.loginUser = (name, password, callback) => {

    const sql = "SELECT * FROM users WHERE name=? AND password=?";
    
    db.query(sql, [name, password], (err, result) => {
        if (err) {
            console.log("DB ERROR [loginUser] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   GET ALL USERS
========================= */
exports.getAllUsers = (callback) => {

    const sql = "SELECT * FROM users";
    
    db.query(sql, (err, result) => {
        if (err) {
            console.log("DB ERROR [getAllUsers] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   GET USER BY ID
========================= */
exports.getUserById = (id, callback) => {

    const sql = "SELECT * FROM users WHERE id=?";
    
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log("DB ERROR [getUserById] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   GET USERS BY CITY
========================= */
exports.getUsersByCity = (city, callback) => {

    const sql = "SELECT * FROM users WHERE city=?";
    
    db.query(sql, [city], (err, result) => {
        if (err) {
            console.log("DB ERROR [getUsersByCity] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   CHANGE PASSWORD
========================= */
exports.changePassword = (id, password, callback) => {

    const sql = "UPDATE users SET password=? WHERE id=?";
    
    db.query(sql, [password, id], (err, result) => {
        if (err) {
            console.log("DB ERROR [changePassword] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   UPDATE USER
========================= */
exports.updateUser = (id, user, callback) => {

    const sql = `
        UPDATE users 
        SET name=?, password=?, gender=?, city=?, dob=?, role=?
        WHERE id=?
    `;

    const values = [
        user.name,
        user.password,
        user.gender,
        user.city,
        user.dob,
        user.role,
        id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.log("DB ERROR [updateUser] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};


/* =========================
   DELETE USER
========================= */
exports.deleteUser = (id, callback) => {

    const sql = "DELETE FROM users WHERE id=?";
    
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log("DB ERROR [deleteUser] ", err);
            return callback(err, null);
        }
        callback(null, result);
    });
};



// const db = require('../config/db');

// exports.addUser = (user, callback) => {
//     const sql = "INSERT INTO users (id,name,password,gender,city,dob,role) VALUES (?,?,?,?,?,?,?)";

//     db.query(sql,
//         [user.id, user.name, user.password, user.gender, user.city, user.dob, user.role],
//         callback
//     );
// };

// exports.loginUser = (name, password, callback) => {

//     const sql = "SELECT * FROM users WHERE name=? AND password=?";
//     db.query(sql, [name, password], callback);
// };


// exports.getAllUsers = (callback) => {
//     const sql = "SELECT * FROM users";
//     db.query(sql, callback);
// };

// exports.getUserById = (id, callback) => {
//     const sql = "SELECT * FROM users WHERE id=?";
//     db.query(sql, [id], callback);
// };

// exports.getUsersByCity = (city, callback) => {
//     db.query("SELECT * FROM users WHERE city=?", [city], callback);
// };

// exports.changePassword = (id, password, callback) => {
//     db.query("UPDATE users SET password=? WHERE id=?", [password, id], callback);
// };

// exports.updateUser = (id, user, callback) => {
//     const sql = `
//         UPDATE users 
//         SET name=?, password=?, gender=?, city=?, dob=? 
//         WHERE id=?
//     `;

//     db.query(sql,
//         [user.name, user.password, user.gender, user.city, user.dob, id],
//         callback
//     );
// };


// exports.deleteUser = (id, callback) => {
//     const sql = "DELETE FROM users WHERE id=?";
//     db.query(sql, [id], callback);
// };