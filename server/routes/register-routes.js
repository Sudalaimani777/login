import { Router } from "express";
import { registerController } from "../controller/index.js"

const registerRouter = Router();

// API Endpoint :- http://localhost:5000/api/auth/register
registerRouter.post("/register", registerController);

export default registerRouter;