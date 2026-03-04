import { useState, useRef, useEffect } from "react";
import { Send, Paperclip, Smile, Video, Phone, MoreHorizontal } from "lucide-react";
import type { ChatMessage, User } from "../types";

const CURRENT_USER: User = { id: "u1", name: "Jan Kowalski" };
const BOT_USER: User = { id: "b1", name: "Schema Sensei", isBot: true };

const INITIAL_MESSAGES: ChatMessage[] = [
    { id: "m1", text: "Hi, I'm Schema Sensei. How can I help you today?", senderId: "b1", timestamp: "18:20" }
];

export function ChatWindow() {
    const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const currentText = inputValue;
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

        const newUserMsg: ChatMessage = {
            id: Date.now().toString(),
            text: currentText,
            senderId: CURRENT_USER.id,
            timestamp: timeString,
        };

        setMessages(prev => [...prev, newUserMsg]);
        setInputValue("");

        // Check if bot was tagged
        if (currentText.includes("@SchemaSensei")) {
            // Simulate Bot API delay
            setTimeout(() => {
                const botReply: ChatMessage = {
                    id: (Date.now() + 1).toString(),
                    text: `Here is a mocked response to your message: "${currentText}". Once the backend is ready, this will be real!`,
                    senderId: BOT_USER.id,
                    timestamp: timeString,
                };
                setMessages(prev => [...prev, botReply]);
            }, 1000);

            // We aim to do the fetch call but naturally it will fail if no backend is running.
            try {
                await fetch("http://localhost:3000/api/messages", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        text: currentText,
                        sender: CURRENT_USER.name,
                        timestamp: timeString
                    })
                });
            } catch (err) {
                console.error("Backend not reachable for POST request:", err);
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-window">
            <div className="chat-header">
                <div className="chat-header-user">
                    <div className="avatar bot-avatar">S</div>
                    <div>
                        <h2>{BOT_USER.name}</h2>
                        <span className="status">Available</span>
                    </div>
                </div>
                <div className="header-actions">
                    <button className="icon-btn"><Video size={20} /></button>
                    <button className="icon-btn"><Phone size={20} /></button>
                    <button className="icon-btn"><MoreHorizontal size={20} /></button>
                </div>
            </div>

            <div className="chat-messages">
                {messages.map((msg, index) => {
                    const isMe = msg.senderId === CURRENT_USER.id;
                    const showAvatar = index === 0 || messages[index - 1].senderId !== msg.senderId;
                    const senderName = isMe ? CURRENT_USER.name : BOT_USER.name;

                    return (
                        <div key={msg.id} className={`message-wrapper ${isMe ? 'message-mine' : 'message-theirs'}`}>
                            {!isMe && showAvatar && (
                                <div className="message-avatar bot-avatar">S</div>
                            )}
                            {!isMe && !showAvatar && (
                                <div className="message-avatar-spacer" />
                            )}
                            <div className="message-content">
                                {showAvatar && (
                                    <div className="message-sender">
                                        {senderName} <span>{msg.timestamp}</span>
                                    </div>
                                )}
                                <div className="message-bubble">
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
                <div className="chat-input-wrapper">
                    <input
                        type="text"
                        placeholder="Type a new message (tag @SchemaSensei to test bot)"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <div className="chat-input-actions">
                        <div>
                            <button className="icon-btn"><Paperclip size={18} /></button>
                            <button className="icon-btn"><Smile size={18} /></button>
                        </div>
                        <button className="send-btn" onClick={handleSend} disabled={!inputValue.trim()}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
