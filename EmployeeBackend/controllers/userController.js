const userService = require('../services/userService');

exports.addUser = (req, res) => {

    console.log("Request Body:", req.body);
    

    userService.addUser(req.body, (err, result) => {

        if (err) {

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).send("Duplicate ID! Please use another ID.");
            }

            return res.status(500).send("Database Error");
        }

        res.send("User Registered Successfully");
    });
};

exports.loginUser = (req, res) => {

    const name = req.body.name.trim();
    const password = req.body.password.trim();

    userService.loginUser(name, password, (err, result) => {

        if (err) return res.status(500).send("Server Error");

        if (result.length > 0) {

            res.json({
                message: "Login successful",
                user: result[0]
            });

        } else {
            res.status(401).send("Invalid Credentials");
        }
    });
};



exports.getAllUsers = (req, res) => {
    userService.getAllUsers((err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.getUserById = (req, res) => {
    userService.getUserById(req.params.id, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.getUsersByCity = (req, res) => {
    userService.getUsersByCity(req.params.city, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.changePassword = (req, res) => {
    const { password } = req.body;

    userService.changePassword(req.params.id, password, (err) => {
        if (err) return res.status(500).send(err);
        res.send("Password updated successfully");
    });
};


exports.updateUser = (req, res) => {
    const id = req.params.id;

    userService.updateUser(id, req.body, (err, result) => {
        if (err) return res.status(500).send("Database Error");

       if (result.affectedRows === 0) {
    return res.status(404).send("User Not Found");
}

res.send("User Updated Successfully");

    });
};

exports.deleteUser = (req, res) => {
    const id = req.params.id;

    userService.deleteUser(id, (err, result) => {
        if (err) return res.status(500).send("Database Error");

        if (result.affectedRows === 0)
            return res.status(404).send("User Not Found");

        res.send("User Deleted Successfully");
    });
};




