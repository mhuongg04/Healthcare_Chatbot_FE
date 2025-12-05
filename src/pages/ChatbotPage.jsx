import { useState, useRef, useEffect } from "react";
import { chatWithBot, createSessionApi } from "../services/chatApi";

export const Chatbot = () => {
    const [sessionId, setSessionId] = useState(null);
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Xin chào! Hãy nhập Bắt đầu để tạo một cuộc hội thoại mới!" }
    ]);
    const [input, setInput] = useState("");
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { sender: "user", text: input };
        setMessages((prev) => [...prev, userMsg]);

        const userText = input;
        setInput("");

        try {
            let currentSession = sessionId;

            if (!sessionId || ["bắt đầu", "xin chào", "hello", "chào", "hi"].includes(userText.toLowerCase())) {
                const sessionRes = await createSessionApi();
                currentSession = sessionRes.sessionId;
                setSessionId(currentSession);

                setMessages((prev) => [
                    ...prev,
                    { sender: "bot", text: "Đã bắt đầu phiên trò chuyện mới! Bạn đang có triệu chứng như thế nào?" }
                ]);

                return;
            }

            const res = await chatWithBot(userText, currentSession);

            const botMsg = {
                sender: "bot",
                text: res.reply || "Bot không trả lời được."
            };

            setMessages((prev) => [...prev, botMsg]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: "Lỗi kết nối server." }
            ]);
        }
    };


    const handleKeyDown = (e) => {
        if (e.key === "Enter") sendMessage();
    };

    return (
        <div className="flex flex-col h-screen w-full bg-gray-100 mb-9">
            <div className="p-4 bg-indigo-600 text-white text-lg font-semibold shadow">
                Chatbot hỗ trợ
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                            }`}
                    >
                        <div
                            className={`px-4 py-2 rounded-2xl max-w-xs shadow 
                            ${msg.sender === "user"
                                    ? "bg-indigo-600 text-white rounded-br-none"
                                    : "bg-white text-gray-800 rounded-bl-none"
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>

            <div className="p-4 bg-white border-t flex items-center gap-3">
                <input
                    type="text"
                    className="flex-1 border rounded-full px-4 py-2 focus:outline-none 
                               focus:ring-2 focus:ring-indigo-400"
                    placeholder="Nhập tin nhắn..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button
                    onClick={sendMessage}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow hover:bg-indigo-700"
                >
                    Gửi
                </button>
            </div>
        </div>
    );
};
