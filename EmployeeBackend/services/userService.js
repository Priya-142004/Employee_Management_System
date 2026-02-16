const userDAO = require('../dao/userDAO');

exports.addUser = (user, callback) => {
    userDAO.addUser(user, callback);
};

exports.loginUser = (id, name, password, callback) => {
    userDAO.loginUser(id, name, password, callback);
};

exports.getAllUsers = (req, res) => {
    userService.getAllUsers((err, result) => {
        if (err) return res.status(500).send("Database Error");
        res.json(result);
    });
};

exports.getAllUsers = (callback) => {
    userDAO.getAllUsers(callback);
};

exports.getUserById = (id, callback) => {
    userDAO.getUserById(id, callback);
};

exports.getUsersByCity = (city, callback) => {
    userDAO.getUsersByCity(city, callback);
};

exports.changePassword = (id, password, callback) => {
    userDAO.changePassword(id, password, callback);
};

exports.updateUser = (id, user, callback) => {
    userDAO.updateUser(id, user, callback);
};

exports.deleteUser = (id, callback) => {
    userDAO.deleteUser(id, callback);
};
