export const queryKeys = {
    authUser: ["authUser"],
    contacts: ["contacts"],
    chatters: ["chatters"],
    unreadUsers: ["unreadUsers"],
    messages: (userId) => ["messages", userId],
}
