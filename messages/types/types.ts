export type Friend = {
    email: string,
    name: string,
    last_message?: string,
    last_message_time?: string,
    unread_message_counter: number,
    avatar_url: string,
    has_conversation: boolean
};

export type Message = {
    sender: string,
    receiver: string,
    message: string,
    created_at: string,
    sended: boolean,
    already_read: boolean,
};
