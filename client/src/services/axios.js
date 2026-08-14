import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_APP_API_URL || "http://localhost:5001/api/auth",
	headers: {
		"Content-Type": "application/json"
	}
});

export default api;
