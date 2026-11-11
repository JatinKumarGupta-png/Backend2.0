import { registerUser } from "../controllers/auth.controller.js";
import {Router} from 'express';
import {registerValidation} from "../validation/auth.validation.js";


const authRouter = Router();

authRouter.post("/register",registerValidation ,registerUser)


export default authRouter;