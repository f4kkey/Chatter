import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { axiosInstance } from "../lib/axios"
import { queryKeys } from "../lib/queryKeys"
import { useAuthUserQuery } from "./useAuthQueries"
import { useChatStore } from "../store/useChatStore"

export const useContactsQuery = () => {
    return useQuery({
        queryKey: queryKeys.contacts,
        queryFn: async () => {
            const res = await axiosInstance.get("/messages/contacts")
            return res.data
        },
    })
}

export const useChattersQuery = () => {
    return useQuery({
        queryKey: queryKeys.chatters,
        queryFn: async () => {
            const res = await axiosInstance.get("/messages/chats")
            return res.data
        },
    })
}

export const useMessagesQuery = (userId) => {
    return useQuery({
        queryKey: queryKeys.messages(userId),
        queryFn: async () => {
            const res = await axiosInstance.get(`/messages/${userId}`)
            return res.data
        },
        enabled: Boolean(userId),
    })
}

export const useUnreadUsersQuery = () => {
    return useQuery({
        queryKey: queryKeys.unreadUsers,
        queryFn: async () => {
            const res = await axiosInstance.get("/messages/unread")
            return res.data
        },
    })
}

export const useSendMessageMutation = () => {
    const queryClient = useQueryClient()
    const selectedUser = useChatStore((state) => state.selectedUser)
    const { data: authUser } = useAuthUserQuery()

    return useMutation({
        mutationFn: async (data) => {
            const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, data)
            return res.data
        },
        onMutate: async (data) => {
            if (!selectedUser || !authUser) return

            const messagesKey = queryKeys.messages(selectedUser._id)
            await queryClient.cancelQueries({ queryKey: messagesKey })

            const previousMessages = queryClient.getQueryData(messagesKey) || []
            const tempMessage = {
                _id: `temp-${Date.now()}`,
                senderID: authUser._id,
                receiverID: selectedUser._id,
                text: data.text,
                image: data.image,
                createdAt: new Date().toISOString(),
            }

            queryClient.setQueryData(messagesKey, [...previousMessages, tempMessage])

            return { messagesKey, previousMessages, tempMessageId: tempMessage._id }
        },
        onSuccess: (savedMessage, _data, context) => {
            if (!context?.messagesKey) return

            queryClient.setQueryData(context.messagesKey, (messages = []) =>
                messages.map((message) =>
                    message._id === context.tempMessageId ? savedMessage : message
                )
            )
            queryClient.invalidateQueries({ queryKey: queryKeys.chatters })
        },
        onError: (error, _data, context) => {
            if (context?.messagesKey) {
                queryClient.setQueryData(context.messagesKey, context.previousMessages)
            }
            toast.error(error.response?.data?.message || error.message)
        },
    })
}
