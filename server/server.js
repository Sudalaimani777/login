import express from "express";
import cors from "cors";
import { config } from "dotenv";
import connectDB from "./config/db.js";
import { loginRouter, registerRouter } from "./routes/index.js"

config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

connectDB();

// API :- http://localhost:5000/api/auth
app.get("/", (req, res) => {
    res.send("Backend server is running successfully!");
});
app.use("/api/auth", registerRouter);
app.use("/api/auth", loginRouter);

app.listen(PORT, () => {
    console.log(`Port runs on LH ${PORT}`)
})