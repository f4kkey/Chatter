import { create } from "zustand"
import { io } from "socket.io-client"

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3000" : "/"

export const useAuthStore = create((set, get) => ({
    socket: null,
    onlineUsers: [],

    connectSocket: (authUser) => {
        if (!authUser || get().socket?.connected) return

        const socket = io(BASE_URL, { withCredentials: true })

        socket.connect()
        set({ socket })

        socket.on("toOnlineUsers", (userIDs) => {
            set({ onlineUsers: userIDs })
        })
    },

    disconnectSocket: () => {
        const { socket } = get()
        if (socket?.connected) socket.disconnect()
        set({ socket: null, onlineUsers: [] })
    },
}))
