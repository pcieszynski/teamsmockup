import { Filter, Edit } from "lucide-react";

const CHATS = [
    { id: "1", name: "Schema Sensei", message: "Bot: Hi, I'm ready to help you.", time: "18:20", unread: true },
    { id: "2", name: "Team Alpha", message: "Meeting starts in 5 minutes", time: "16:45", unread: false },
    { id: "3", name: "Anna Nowak", message: "Can you send me the report?", time: "Yesterday", unread: false },
    { id: "4", name: "Project Sync", message: "You: Sounds good, see you.", time: "Yesterday", unread: false },
    { id: "5", name: "IT Support", message: "Ticket #1234 has been resolved.", time: "Monday", unread: false }
];

export function ChatList() {
    return (
        <div className="chat-list">
            <div className="chat-list-header">
                <div className="chat-title-row">
                    <h2>Chat</h2>
                    <div className="header-actions">
                        <button className="icon-btn"><Filter size={18} /></button>
                        <button className="icon-btn"><Edit size={18} /></button>
                    </div>
                </div>
                <div className="search-bar">
                    <input type="text" placeholder="Search" />
                </div>
            </div>
            <div className="chats">
                {CHATS.map(chat => (
                    <div key={chat.id} className={`chat-item ${chat.id === "1" ? "active" : ""}`}>
                        <div className={`avatar ${chat.id === "1" ? "bot-avatar" : ""}`}>
                            {chat.name.charAt(0)}
                        </div>
                        <div className="chat-preview">
                            <div className="chat-preview-header">
                                <span className={`chat-name ${chat.unread ? 'unread' : ''}`}>{chat.name}</span>
                                <span className="chat-time">{chat.time}</span>
                            </div>
                            <div className="chat-preview-message">
                                {chat.message}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
