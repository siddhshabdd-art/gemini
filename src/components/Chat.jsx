// // src/components/Chat.jsx
// import React, { useContext, useState } from "react";
// import { GeminiContext } from "../context/GeminiContextProvider";

// const Chat = () => {
//     const { messages, onSent, isLoading, error } = useContext(GeminiContext);
//     const [input, setInput] = useState("");

//     const handleSend = () => {
//         if (input.trim()) {
//             onSent(input);
//             setInput("");
//         }
//     };

//     return (
//         <div>
//             <div>
//                 {messages.map((msg, index) => (
//                     <p key={index}>
//                         <strong>{msg.sender}:</strong> {msg.content}
//                     </p>
//                 ))}
//                 {isLoading && <p><em>Gemini is thinking...</em></p>}
//                 {error && <p style={{ color: "red" }}>{error}</p>}
//             </div>

//             <input
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 placeholder="Ask Gemini something..."
//             />
//             <button onClick={handleSend} disabled={isLoading}>
//                 Send
//             </button>
//         </div>
//     );
// };

// export default Chat;
// src/components/Chat.jsx
import React, { useContext, useState } from "react";
import { GeminiContext } from "../context/GeminiContextProvider";

const Chat = () => {
    const { messages, onSent, isLoading, error } = useContext(GeminiContext);
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (input.trim()) {
            onSent(input);
            setInput("");
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-6 flex flex-col h-[80vh]">
            <h1 className="text-2xl font-bold mb-4 text-gray-800">Gemini AI Chat</h1>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4 border rounded p-4 bg-gray-50">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                            }`}
                    >
                        <div
                            className={`max-w-xs px-4 py-2 rounded-lg text-white ${msg.sender === "user"
                                    ? "bg-blue-500"
                                    : "bg-gray-700"
                                }`}
                        >
                            {msg.content}
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <p className="text-sm italic text-gray-500">Gemini is thinking...</p>
                )}

                {error && (
                    <p className="text-sm text-red-500 font-medium">{error}</p>
                )}
            </div>

            <div className="flex items-center space-x-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    onClick={handleSend}
                    disabled={isLoading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                    {isLoading ? "Sending..." : "Send"}
                </button>
            </div>
        </div>
    );
};

export default Chat;
