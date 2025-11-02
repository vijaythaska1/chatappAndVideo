const express = require('express');
const UserController = require('../controllers/userController');

const router = express.Router();
const userController = new UserController();

router.post('/create', userController.createUser);
router.get('/getallusers', userController.getAllUsers);
router.get('/search', userController.searchUsers);
router.get('/getid/:id', userController.getUserById);
router.put('/update/:id', userController.updateUser);
router.delete('/delete/:id', userController.softDeleteUser);
router.delete('/delete/:id/hard', userController.hardDeleteUser);

module.exports = router;