import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/auth",
withCredentials: true,
});

export async function login(username, password) {
    const response = await API.post("/login", { 
        username, password 
    });
    return response.data;
}
export async function register(username, email, password) {
    const response = await API.post("/register", {
        username, email, password
    });
    return response.data;
}

export async function getMe() {
    const response = await API.get("/get-me");
    return response.data;
}