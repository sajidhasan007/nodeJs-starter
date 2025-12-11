import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { validate } from "../middlewares/validate.middleware";
import { createUserSchema } from "../validators/user.validation";

const userRoutes = Router();

userRoutes.post("/", validate(createUserSchema), UserController.create);
userRoutes.get("/", UserController.getAll);

export default userRoutes;
