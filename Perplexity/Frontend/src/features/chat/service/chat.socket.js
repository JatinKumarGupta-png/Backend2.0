import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'

export const initializeSocket = () => {
    const socket = io(SOCKET_URL, {
        withCredentials: true,
    })

    socket.on('connect', () => {
        console.log('Connected to socket.IO server')
    })

    return socket
}