import express from "express";
import { create, deleteUser, getAllUsers, getUserByID, update } from "../controller/user.controller.js";



const router = express.Router()

router.post('/user', create);
router.get('/users', getAllUsers);
router.get('/user/:id', getUserByID);
router.put('/update/user/:id', update);
router.delete('/delete/user/:id', deleteUser);



export default router;