// Admin only
exports.isAdmin = (req, res, next) => {
    const role = req.headers.role;

    if (!role) {
        return res.status(401).send("Role header missing");
    }

    if (role.toUpperCase() !== "ADMIN") {
        return res.status(403).send("Admin access only");
    }

    next();
};

// Employee only
exports.isEmployee = (req, res, next) => {
    if (req.headers.role === "EMPLOYEE") {
        return next();
    }
    return res.status(403).send("Employee access only");
};

// Admin + Employee (own data only)
exports.isAuthorized = (req, res, next) => {

    const role = req.headers.role;
    const loggedInUserId = req.headers.userid;
    const requestedUserId = req.params.id;

    if (role === "ADMIN") {
        return next();
    }

    if (role === "EMPLOYEE" && requestedUserId == loggedInUserId) {
        return next();
    }

    return res.status(403).send("Access denied");
};



