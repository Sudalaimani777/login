import axios from "axios";

let rawUrl = import.meta.env.VITE_APP_API_URL || "https://login-server-kuvo.onrender.com/api/auth";

if (rawUrl && !rawUrl.endsWith("/api/auth")) {
	rawUrl = rawUrl.replace(/\/+$/, "") + "/api/auth";
}

const api = axios.create({
	baseURL: rawUrl,
	headers: {
		"Content-Type": "application/json"
	}
});

export default api;
