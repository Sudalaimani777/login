import registerModel from "../model/register.model.js"
import bcrypt from "bcrypt";


const loginController = async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({ message: "Enter the required fields" })
        }

        const user = await registerModel.findOne({ email });

        if (!user) {
            return response.status(404).json({ message: "User not registered. Please register first." })
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return response.status(401).json({ message: "Invalid email or password." })
        }

        response.status(200).json({
            message: `Login successful. Welcome, ${user.name}`,
            user: {
                userId: user._id,
                name: user.name,
                email: user.email
            }
        })
    } catch (err) {
        response.status(500).json({
            message: "Something went wrong while login, please try again",
            error: err.message
        })
    }
}

export default loginController;