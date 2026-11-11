import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
})

export const sendMessage = async ({ message, chatId }) => {
    const response = await api.post("/api/chats/message", {
        message,
        chat: chatId,
    })
    return response.data
}
