import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_APP_API_URL || "https://login-server-kuvo.onrender.com/api/auth",
	headers: {
		"Content-Type": "application/json"
	}
});

export default api;
