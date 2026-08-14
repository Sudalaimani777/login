import { model } from "mongoose";
import { registerSchema } from "../schema/register.schema.js";

const registerModel = model("register-data-model", registerSchema);

export default registerModel;