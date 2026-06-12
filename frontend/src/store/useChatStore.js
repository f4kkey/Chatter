import { create } from "zustand"
import { queryClient } from "../lib/queryClient"
import { queryKeys } from "../lib/queryKeys"
import { useAuthStore } from "./useAuthStore"

export const useChatStore = create((set, get) => ({
    tab: "chats",
    selectedUser: null,

    setTab: (tab) => set({ tab }),
    setSelectedUser: (user) => {
        set({ selectedUser: user })

        if (user) {
            queryClient.setQueryData(queryKeys.unreadUsers, (unreadUsers = []) =>
                unreadUsers.filter((id) => id !== user._id)
            )
        }
    },

    subscribeToMessages: () => {
        const { socket } = useAuthStore.getState()
        if (!socket) return

        socket.off("newMessage")

        socket.on("newMessage", (newMessage) => {
            const { selectedUser } = get()

            if (selectedUser?._id === newMessage.senderID) {
                queryClient.setQueryData(queryKeys.messages(selectedUser._id), (messages = []) => [
                    ...messages,
                    newMessage,
                ])
            } else {
                queryClient.setQueryData(queryKeys.unreadUsers, (unreadUsers = []) => {
                    if (unreadUsers.includes(newMessage.senderID)) return unreadUsers
                    return [...unreadUsers, newMessage.senderID]
                })
            }

            queryClient.invalidateQueries({ queryKey: queryKeys.chatters })
        })
    },

    unsubscribeFromMessages: () => {
        const { socket } = useAuthStore.getState()
        if (socket) socket.off("newMessage")
    },
}))
