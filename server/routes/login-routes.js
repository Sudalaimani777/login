import { Router } from "express";
import {loginController} from "../controller/index.js"

const loginRouter = Router();

// End Point :- http://localhost:5000/api/auth/login
loginRouter.post("/login", loginController);

export default loginRouter;