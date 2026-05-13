import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! I\'m your AI Real Estate Assistant. How can I help you find your dream property today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const suggestedPrompts = [
    'Suggest apartments under ₹80L',
    'Show luxury villas',
    'Best property for investment',
    'Suggest family-friendly projects'
  ];

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { type: 'user', text }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(text);
      setMessages(prev => [...prev, { type: 'bot', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const generateResponse = (query) => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('apartment') || lowerQuery.includes('80l')) {
      return 'I found 3 apartments under ₹80L:\n\n1. Urban Nest - Powai, Mumbai - ₹72L (2BHK, 1,200 sq.ft)\n2. Green Valley - Kharadi, Pune - ₹68L (2BHK, 1,100 sq.ft)\n3. Sky View - Whitefield, Bangalore - ₹75L (2BHK, 1,300 sq.ft)\n\nWould you like more details on any of these?';
    }

    if (lowerQuery.includes('villa') || lowerQuery.includes('luxury')) {
      return 'Here are our premium luxury villas:\n\n1. Garden Estate - Jubilee Hills, Hyderabad - ₹7.1 Cr (5BHK, 5,000 sq.ft)\n2. Modern Villa - Whitefield, Bangalore - ₹6.2 Cr (5BHK, 4,500 sq.ft)\n3. Riverside Villa - Kharadi, Pune - ₹5.5 Cr (4BHK, 3,800 sq.ft)\n\nAll properties feature premium amenities and modern architecture.';
    }

    if (lowerQuery.includes('investment')) {
      return 'For investment purposes, I recommend:\n\n1. Upcoming areas: Whitefield (Bangalore), Kharadi (Pune)\n2. High appreciation zones: Bandra West (Mumbai), Jubilee Hills (Hyderabad)\n3. Commercial properties in IT corridors\n\nExpected ROI: 12-18% annually. Would you like a detailed market analysis?';
    }

    if (lowerQuery.includes('family')) {
      return 'Family-friendly projects with excellent amenities:\n\n1. Astra Towers - Bangalore (3/4BHK, Schools nearby, Parks)\n2. Urban Vista - Pune (3BHK, Gated community, Playground)\n3. Skyline Heights - Mumbai (3/4BHK, Club house, Swimming pool)\n\nAll properties are in safe, well-connected neighborhoods.';
    }

    return 'I can help you with:\n• Property search and recommendations\n• Investment advice\n• Market analysis\n• Amenities and location details\n\nPlease tell me more about what you\'re looking for!';
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center glow-gold-strong"
      >
        <MessageCircle size={28} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-8 right-8 z-50 w-96 h-[600px] glass-dark rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={20} />
                <span className="font-semibold">AI Real Estate Assistant</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-primary-foreground/20 rounded-lg transition-colors duration-200"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-xl ${
                      message.type === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'glass'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="glass p-3 rounded-xl">
                    <div className="flex gap-1">
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-2 h-2 bg-primary rounded-full"
                      />
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                        className="w-2 h-2 bg-primary rounded-full"
                      />
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                        className="w-2 h-2 bg-primary rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {messages.length === 1 && (
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground font-medium tracking-wide">SUGGESTED PROMPTS</p>
                  {suggestedPrompts.map((prompt, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => handleSendMessage(prompt)}
                      className="w-full text-left p-3 glass rounded-lg text-sm hover:bg-secondary transition-all duration-200"
                    >
                      {prompt}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 bg-secondary text-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSendMessage(inputValue)}
                  className="px-4 py-3 bg-primary text-primary-foreground rounded-xl transition-all duration-200"
                >
                  <Send size={20} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default AIAssistant;