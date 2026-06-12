import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { axiosInstance } from "../lib/axios"
import { queryKeys } from "../lib/queryKeys"
import { useAuthStore } from "../store/useAuthStore"
import { useChatStore } from "../store/useChatStore"

export const useAuthUserQuery = () => {
    return useQuery({
        queryKey: queryKeys.authUser,
        queryFn: async () => {
            const res = await axiosInstance.get("/auth/getme")
            return res.data
        },
    })
}

export const useLoginMutation = () => {
    const queryClient = useQueryClient()
    const connectSocket = useAuthStore((state) => state.connectSocket)

    return useMutation({
        mutationFn: async (data) => {
            const res = await axiosInstance.post("/auth/login", data)
            return res.data
        },
        onSuccess: (authUser) => {
            queryClient.setQueryData(queryKeys.authUser, authUser)
            connectSocket(authUser)
            toast.success("Log in succeed")
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message)
        },
    })
}

export const useRegisterMutation = () => {
    const queryClient = useQueryClient()
    const connectSocket = useAuthStore((state) => state.connectSocket)

    return useMutation({
        mutationFn: async (data) => {
            const res = await axiosInstance.post("/auth/register", data)
            return res.data
        },
        onSuccess: (authUser) => {
            queryClient.setQueryData(queryKeys.authUser, authUser)
            connectSocket(authUser)
            toast.success("Account created")
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message)
        },
    })
}

export const useLogoutMutation = () => {
    const queryClient = useQueryClient()
    const disconnectSocket = useAuthStore((state) => state.disconnectSocket)
    const setSelectedUser = useChatStore((state) => state.setSelectedUser)

    return useMutation({
        mutationFn: async () => {
            await axiosInstance.post("/auth/logout")
        },
        onSuccess: () => {
            disconnectSocket()
            setSelectedUser(null)
            queryClient.setQueryData(queryKeys.authUser, null)
            queryClient.removeQueries({ queryKey: queryKeys.contacts })
            queryClient.removeQueries({ queryKey: queryKeys.chatters })
            queryClient.removeQueries({ queryKey: queryKeys.unreadUsers })
            queryClient.removeQueries({ queryKey: ["messages"] })
            toast.success("Log out succeed")
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message)
        },
    })
}

export const useUpdateProfileMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data) => {
            const res = await axiosInstance.put("/auth/updateProfile", data)
            return res.data
        },
        onSuccess: (authUser) => {
            queryClient.setQueryData(queryKeys.authUser, authUser)
            toast.success("Profile updated")
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || error.message)
        },
    })
}
