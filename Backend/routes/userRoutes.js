const express = require('express');
const router = express.Router();
const { addUser, getAllUsers, getUserById, loginUser, updateUser } = require('../controller/userController');
const { forgotPassword, resetPassword } = require('../controller/userController');


// POST /api/user/register (alias for addUser)
router.post('/register', addUser);

// POST /api/user/addUser
router.post('/addUser', addUser);

// POST /api/user/login
router.post('/login', loginUser);

// POST /api/user/forgot-password
router.post('/forgot-password', forgotPassword);

// POST /api/user/reset-password
router.post('/reset-password', resetPassword);

// GET /api/user/getAllUsers
router.get('/getAllUsers', getAllUsers);

// GET /api/user/getUserByid/:id
router.get('/getUserByid/:id', getUserById);

// PUT /api/user/updateUser/:id
router.put('/updateUser/:id', updateUser);

// Alias routes for clients using different path or POST method
router.put('/updateUserByid/:id', updateUser);
router.post('/updateUserByid/:id', updateUser);

// Allow updating via the getUserByid path (alias for update)
router.put('/getUserByid/:id', updateUser);
router.post('/getUserByid/:id', updateUser);

// // Return a simple listing of available user routes
// router.get('/', (req, res) => {
//   res.json({
//     routes: [
//       { method: 'POST', path: '/api/user/register' },
//       { method: 'POST', path: '/api/user/addUser' },
//       { method: 'POST', path: '/api/user/login' },
//       { method: 'GET', path: '/api/user/getAllUsers' },
//       { method: 'GET', path: '/api/user/getUserByid/:id' },
//       { method: 'PUT', path: '/api/user/updateUser/:id' },
//       { method: 'PUT/POST', path: '/api/user/updateUserByid/:id' },
//     ],
//   });
// });

module.exports = router;