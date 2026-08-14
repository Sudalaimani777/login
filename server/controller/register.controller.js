import registerModel from "../model/register.model.js"
import bcrypt from "bcrypt";


const registerController = async (request, response) => {
    try {
        const { name, dob, email, password, rePassword, qualification, gender, state, address, phoneNumber } = request.body;

        const missedInformation = !name || !dob || !email || !password || !rePassword || !qualification || !gender || !state || !address || !phoneNumber;

        if (missedInformation) {
            return response.status(400).json({
                message: "All fields are required"
            })
        }

        if (!Array.isArray(qualification) || qualification.length === 0) {
            return response.status(400).json({ message: "At least one qualification must be selected" })
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return response.status(400).json({ message: "Invalid email format" })
        }

        if (!/^\d{10}$/.test(phoneNumber)) {
            return response.status(400).json({ message: "Phone number must be 10 digits" })
        }

        const dobDate = new Date(dob);
        if (isNaN(dobDate.getTime())) {
            return response.status(400).json({ message: "Invalid date of birth" })
        }

        if (password.length < 6) {
            return response.status(400).json({ message: "Password must be at least 6 characters" })
        }

        if (password !== rePassword) {
            return response.status(400).json({ message: "Re-password must match password" })
        }

        const checkExistingEmail = await registerModel.findOne({ email });

        if (checkExistingEmail) {
            return response.status(422).json({
                message: "Email already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const registeredUser = await registerModel.create({ name, dob: dobDate, email, password: hashedPassword, qualification, gender, state, address, phoneNumber });

        response.status(201).json({
            message: `User registered successfully. Welcome, ${registeredUser.name}`,
            user: {
                userId: registeredUser._id,
                name: registeredUser.name,
                email: registeredUser.email
            }
        })


    } catch (err) {
        response.status(500).json({
            message: "Something went wrong while registration",
            error: err.message
        })
    }
}

export default registerController;