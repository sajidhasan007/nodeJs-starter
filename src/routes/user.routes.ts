import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import validateRequest from "../middlewares/validateRequest.js";
import { createUserSchema } from "../validators/user.validation.js";

const userRoutes = Router();

userRoutes.post("/", validateRequest(createUserSchema), UserController.create);
userRoutes.get("/", UserController.getAll);

export default userRoutes;
