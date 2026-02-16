const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const roleMiddleware = require("../middleware/roleMiddleware");

// LOGIN
router.post("/login", userController.loginUser);

// ADD USER ✅
router.post('/add', userController.addUser);

// ADMIN ROUTES
router.get("/", roleMiddleware.isAdmin, userController.getAllUsers);
router.get("/city/:city", roleMiddleware.isAdmin, userController.getUsersByCity);

// ADMIN + EMPLOYEE (own)
router.get("/:id", roleMiddleware.isAuthorized, userController.getUserById);
//router.get("/users/:id", roleMiddleware.isAuthorized, userController.getUserById);

router.put('/:id', roleMiddleware.isAdmin, userController.updateUser);
router.delete('/:id', roleMiddleware.isAdmin, userController.deleteUser);


// EMPLOYEE
router.put("/change-password/:id", roleMiddleware.isEmployee, userController.changePassword);

module.exports = router; 




// const express = require('express');
// const router = express.Router();
// const userController = require('../controllers/userController');

// router.post('/add', userController.addUser);
// router.post('/login', userController.loginUser);

// router.get('/all', userController.getAllUsers);
// router.get('/:id', userController.getUserById);

// router.put('/update/:id', userController.updateUser);
// router.delete('/delete/:id', userController.deleteUser);

// module.exports = router;
