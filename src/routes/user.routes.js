import express from "express";
import {
    getUsers,
    createUser,
    UpdateUser,
    deleteUser
}from "../controllers/user.controller.js";
import {validate} from "../middlewares/validate.middleware.js";
import { createUserDTO,UpdateUserDTO} from "../dto/user.dto.js";

const router = express.Router();
router.get("/",getUsers);

router.post(
    "/",
    validate(createUserDTO),
    createUser,
);

router.patch("/:id",validate(UpdateUserDTO),UpdateUser);

router.delete("/:id",deleteUser);

export default router;


//the file define all the api routes reltred to the user 
//its main purpose is to connect the controller with proper http route
