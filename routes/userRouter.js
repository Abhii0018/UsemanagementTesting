import express from 'express';

import {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getUserByIdFromBody,
    updateUserFromBody,
    deleteUserFromBody
} from '../controllers/userController.js';


import {checkAuth,validateUserId} from '../middleware/auth.js';
import {validateCreateuserDTO} from '../dtos/userDTO.js';
// import {validateUser} from '../middleware/validation.js';


const router=express.Router();

router.post('/users',checkAuth, validateCreateuserDTO, createUser);
router.get('/users', checkAuth, getUsers);
router.get('/users/:id', checkAuth, validateUserId, getUserById);
router.put('/users/:id', checkAuth, validateUserId, updateUser);
router.delete('/users/:id', checkAuth, validateUserId, deleteUser);
router.patch('/users/:id', checkAuth, validateUserId, updateUser);

// Routes using req.body.id
router.post('/users/body/get', checkAuth, validateUserId, getUserByIdFromBody);
router.post('/users/body/update', checkAuth, validateUserId, updateUserFromBody);
router.post('/users/body/delete', checkAuth, validateUserId, deleteUserFromBody);

export default router;