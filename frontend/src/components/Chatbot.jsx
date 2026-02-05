import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hello! I am the CityShield Assistant. I can help you understand risk levels, safety regulations, and mitigation strategies. Ask me anything!' }
    ]);
    const [input, setInput] = useState('');
    const location = useLocation();

    // Context-aware greeting when page changes
    useEffect(() => {
        if (!isOpen) return;

        let contextMessage = "";
        switch (location.pathname) {
            case '/analyze':
                contextMessage = "I see you're analyzing a project. I can explain parameters like 'Soil Type' or 'Drainage'.";
                break;
            case '/dashboard':
                contextMessage = "This is your command center. Ask me about recent high-risk alerts.";
                break;
            case '/mitigation':
                contextMessage = "Need help implementing these strategies? I can provide specific examples.";
                break;
            default:
                break;
        }

        if (contextMessage) {
            setMessages(prev => [...prev, { type: 'bot', text: contextMessage }]);
        }
    }, [location.pathname, isOpen]);
//added for chatbot
    const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;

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

        setMessages(prev => [...prev, { type: 'bot', text: data.reply }]);
    } catch (err) {
        setMessages(prev => [
            ...prev,
            { type: 'bot', text: "⚠️ AI server not reachable" }
        ]);
    }
};

       
      //commented for removing hard code
      //   // // Simulate bot response
        // setTimeout(() => {
        //     let response = "I'm not sure about that. Try asking about 'risk levels', 'mitigation', or 'safety norms'.";
        //     const lowerInput = input.toLowerCase();
            
        //     // Context-aware responses
        //     if (location.pathname === '/analyze' && (lowerInput.includes('soil') || lowerInput.includes('drainage'))) {
        //         response = "Soil type and drainage significantly affect the structural stability and environmental impact. Sandy soil and poor drainage increase the risk score.";
        //     }
        //     // General responses
        //     else if (lowerInput.includes('high risk')) {
        //         response = "A 'High Risk' classification means the construction project significantly exceeds environmental thresholds (AQI, Noise) or poses severe safety risks. Mandatory Environmental Impact Assessment (EIA) is required.";
        //     } else if (lowerInput.includes('mitigation') || lowerInput.includes('reduce')) {
        //         response = "Common mitigation strategies include: installing anti-smog guns, scheduling high-noise activities for daytime only, creating buffer zones, and deploying traffic marshals.";
        //     } else if (lowerInput.includes('aqi') || lowerInput.includes('air')) {
        //         response = "We monitor Air Quality Index (AQI) in real-time. Construction is often restricted when AQI crosses 300 (Very Poor) to prevent worsening public health.";
        //     } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        //         response = "Hi there! How can I assist you with construction impact analysis today?";
        //     } else if (lowerInput.includes('score')) {
        //         response = "The Impact Score (0-100) is calculated based on AQI, Noise Levels, Traffic Density, Safety Risks, and Construction Parameters. Higher score = Higher Impact.";
        //     }

        //     setMessages(prev => [...prev, { type: 'bot', text: response }]);
        // }, 1000);

        
    

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg hover:scale-105 transition-all z-50 ${isOpen ? 'hidden' : 'flex'} items-center gap-2`}
            >
                <MessageCircle className="w-6 h-6" />
                <span className="text-sm font-bold pr-1">Ask AI</span>
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-80 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 animate-fade-in-up overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/20 p-1.5 rounded-lg">
                                <Sparkles className="w-4 h-4 text-yellow-300" />
                            </div>
                            <div>
                                <span className="font-bold text-sm block">CityShield AI</span>
                                <span className="text-xs text-blue-100 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> Online
                                </span>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition">
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                                    msg.type === 'user' 
                                        ? 'bg-blue-600 text-white rounded-br-none shadow-md' 
                                        : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-3 border-t bg-white flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about risks, scores..."
                            className="flex-1 text-sm p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white transition-colors"
                        />
                        <button type="submit" className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed" disabled={!input.trim()}>
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;