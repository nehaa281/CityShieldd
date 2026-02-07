import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, Minimize2, HelpCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hello! I am your Impact Assistant. Ask me about construction impact scores, parameters, or mitigation strategies.' }
    ]);
    const [input, setInput] = useState('');
    const location = useLocation();
    const messagesEndRef = useRef(null);

    const predefinedQuestions = [
        "What does this score mean?",
        "Why is my impact score high?",
        "How can I reduce the impact?",
        "What data is used?",
        "Is this score legally binding?",
        "How accurate is this system?"
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // Context-aware greeting when page changes
    useEffect(() => {
        if (!isOpen) return;

        let contextMessage = "";
        switch (location.pathname) {
            case '/analyze':
                contextMessage = "You're on the Analyze page. I can help explain impact parameters like Air Quality or Noise Levels.";
                break;
            case '/dashboard':
                contextMessage = "This is the Dashboard. Ask me about overall city trends or specific project statuses.";
                break;
            case '/mitigation':
                contextMessage = "Viewing Mitigation strategies? I can suggest specific actions to lower your impact score.";
                break;
            default:
                break;
        }

        if (contextMessage) {
            setMessages(prev => [...prev, { type: 'bot', text: contextMessage }]);
        }
    }, [location.pathname, isOpen]);

    const handleSend = async (textInput) => {
        const userMessage = textInput || input;
        if (!userMessage.trim()) return;

        // show user message immediately
        setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
        setInput('');

        try {
            const res = await fetch("http://localhost:5000/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: userMessage,
                    context: location.pathname.replace("/", "")
                })
            });

            const data = await res.json();
            console.log("Chatbot Response:", data); // Debug log

            let replyText = data.reply || "I'm having trouble processing that right now.";
            
            // Safety check for navigation tag
            if (typeof replyText === 'string') {
                const navMatch = replyText.match(/<<NAVIGATE: (.*?)>>/);
                if (navMatch) {
                    const path = navMatch[1];
                    replyText = replyText.replace(navMatch[0], ''); // Remove tag from display
                    navigate(path);
                }
            }

            setMessages(prev => [...prev, { type: 'bot', text: replyText }]);
        } catch (err) {
            console.error("Chatbot Error:", err);
            setMessages(prev => [
                ...prev,
                { type: 'bot', text: "⚠️ AI server not reachable. Please check your connection." }
            ]);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        handleSend(input);
    };

    // Helper to parse simple markdown (bold, bullet points, newlines)
    const formatMessage = (text) => {
        if (!text) return null;
        
        return text.split('\n').map((line, i) => {
            // Handle bullet points
            const trimmed = line.trim();
            const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
            const contentStr = isBullet ? trimmed.substring(2) : line;
            
            // Handle bold text (**text**)
            const parts = contentStr.split(/(\*\*.*?\*\*)/g).map((part, j) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={j} className="font-bold text-indigo-700">{part.slice(2, -2)}</strong>;
                }
                return part;
            });

            if (isBullet) {
                return (
                    <div key={i} className="flex gap-2 ml-2 mb-1 items-start">
                        <span className="text-blue-500 mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 block"></span>
                        <span>{parts}</span>
                    </div>
                );
            }
            
            // Regular text line
            return <div key={i} className={`${i > 0 ? 'mt-1' : ''}`}>{parts}</div>;
        });
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl hover:scale-105 transition-all duration-300 z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 flex'} items-center gap-2`}
            >
                <MessageCircle className="w-6 h-6" />
                <span className="hidden sm:inline text-sm font-bold pr-1">Impact Assistant</span>
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 w-auto sm:w-96 h-[600px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col z-50 transition-all duration-300 transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10 pointer-events-none'}`}>
                
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-t-3xl flex justify-between items-center shadow-md">
                    <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-full">
                            <Sparkles className="w-5 h-5 text-yellow-300" />
                        </div>
                        <div>
                            <span className="font-bold text-base block">Impact Assistant</span>
                            <span className="text-xs text-blue-100 flex items-center gap-1.5">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> 
                                Online & Ready
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <button 
                            onClick={() => setIsOpen(false)} 
                            className="hover:bg-white/20 p-2 rounded-full transition-colors"
                            aria-label="Minimize"
                            title="Minimize"
                        >
                            <Minimize2 className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={() => setIsOpen(false)} 
                            className="hover:bg-red-500/80 hover:text-white p-2 rounded-full transition-colors"
                            aria-label="Close"
                            title="Close"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.type === 'bot' && (
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                                    <Bot className="w-5 h-5 text-indigo-600" />
                                </div>
                            )}
                            <div className={`max-w-[80%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                                msg.type === 'user' 
                                    ? 'bg-blue-600 text-white rounded-br-sm' 
                                    : 'bg-white border border-gray-100 text-gray-700 rounded-bl-sm'
                            }`}>
                                {formatMessage(msg.text)}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions (Predefined Intents) */}
                <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 overflow-x-auto whitespace-nowrap scrollbar-hide">
                    <div className="flex gap-2">
                        {predefinedQuestions.map((q, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSend(q)}
                                className="inline-flex items-center px-3 py-1.5 bg-white border border-blue-200 text-blue-600 text-xs rounded-full hover:bg-blue-50 hover:border-blue-300 transition-colors shadow-sm whitespace-nowrap"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Input Area */}
                <form onSubmit={handleFormSubmit} className="p-4 border-t border-gray-100 bg-white rounded-b-3xl">
                    <div className="flex gap-2 items-center bg-gray-50 p-1.5 rounded-full border border-gray-200 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your question..."
                            className="flex-1 text-sm px-4 py-2 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                        />
                        <button 
                            type="submit" 
                            disabled={!input.trim()}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-2.5 rounded-full hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            <Send className="w-4 h-4 ml-0.5" />
                        </button>
                    </div>
                    <div className="text-center mt-2">
                        <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
                            Powered by CityShield AI <Sparkles className="w-2 h-2" />
                        </p>
                    </div>
                </form>
            </div>
        </>
    );
};

export default Chatbot;