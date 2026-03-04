export interface User {
    id: string;
    name: string;
    avatar?: string;
    isBot?: boolean;
}

export interface ChatMessage {
    id: string;
    text: string;
    senderId: string;
    timestamp: string;
}
