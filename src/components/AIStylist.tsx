import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  ArrowRight, 
  AlertCircle,
  HelpCircle,
  Scissors
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "user" | "bot";
  content: string;
}

interface AIStylistProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIStylist({ isOpen, onClose }: AIStylistProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      content: "Welcome to the Queens Hair place VIP Styling Room, darling! I am your AI Hair Consultant, trained in raw donor human hair aesthetics, HD lace installations, and face-shape pairing.\n\nDescribe your face shape, desired length, budget, or preferred texture, and I'll select the perfect crown for you."
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested questions
  const SUGGESTED_PROMPTS = [
    "Recommend a structured wig for a round face shape.",
    "What's the difference between 180% and 250% density?",
    "Recommend a luxury wig under ₦300,000.",
    "How do I wash and maintain my bone straight wig?"
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      content: text
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map to Express-compliant structure
      const response = await fetch("/api/consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            sender: m.sender,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Failed to contact stylist server.");
      }

      const data = await response.json();
      
      const botMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        content: data.reply
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("AI Stylist Connection Error:", error);
      const errorMsg: Message = {
        id: Math.random().toString(),
        sender: "bot",
        content: "I apologize, queen. A temporary server blip occurred. Let me recommend our best seller **Aurora Double Drawn Bone Straight Wig** in 24 inches for instant elegance!\n\n*(Note: Standard Gemini API offline configuration activated)*"
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to render simple Markdown line-by-line beautifully as elegant HTML elements
  const renderMarkdown = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let content = line;
      
      // Handle Headers
      if (line.startsWith("### ")) {
        return <h4 key={idx} className="text-sm font-bold text-[#1C1C1C] mt-4 mb-2 tracking-wide uppercase text-left">{line.replace("### ", "")}</h4>;
      }
      if (line.startsWith("## ")) {
        return <h3 key={idx} className="text-base font-serif font-bold text-brand-purple mt-4 mb-2 text-left">{line.replace("## ", "")}</h3>;
      }
      if (line.startsWith("# ")) {
        return <h2 key={idx} className="text-lg font-serif font-bold text-[#1C1C1C] mt-5 mb-3 text-left">{line.replace("# ", "")}</h2>;
      }

      // Handle Bullet Lists
      if (line.startsWith("- ") || line.startsWith("* ")) {
        const cleanText = line.substring(2);
        return (
          <li key={idx} className="ml-4 list-disc text-xs sm:text-sm text-[#1C1C1C]/80 my-1 leading-relaxed text-left">
            {parseBoldText(cleanText)}
          </li>
        );
      }

      // Default paragraph with potential bold text parsing
      if (line.trim() === "") {
        return <div key={idx} className="h-2" />;
      }

      return (
        <p key={idx} className="text-xs sm:text-sm text-[#1C1C1C]/80 leading-relaxed my-1.5 font-light text-left">
          {parseBoldText(content)}
        </p>
      );
    });
  };

  // Parses text like "this is **bold** text" into JSX elements
  const parseBoldText = (text: string) => {
    const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
    if (parts.length === 1) return text;
    
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="font-bold text-brand-pink">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
          
          {/* Overlay clickable background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs pointer-events-auto cursor-pointer"
          />

          {/* AI Stylist Panel */}
          <motion.div
            initial={{ x: "100%", opacity: 0.95 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.95 }}
            transition={{ type: "spring", damping: 24, stiffness: 180 }}
            className="relative w-full max-w-md h-full bg-white border-l border-black/5 shadow-2xl flex flex-col pointer-events-auto text-left"
          >
            {/* Header */}
            <div className="p-6 border-b border-black/5 flex items-center justify-between bg-gradient-to-r from-white to-brand-purple/5 relative text-left">
              {/* Outer pink glow spot */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-pink/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-pink p-0.5 flex items-center justify-center relative">
                  <Bot className="w-5 h-5 text-white animate-none" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-serif font-bold text-[#1C1C1C] flex items-center gap-1 text-left">
                    AI Hair Consultant
                    <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
                  </h3>
                  <p className="text-[10px] text-brand-purple tracking-wider uppercase font-semibold text-left">VIP Styling Concierge</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 bg-black/5 hover:bg-black/10 border border-black/5 rounded-full text-[#1C1C1C]/70 hover:text-[#1C1C1C] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F8F8F8] text-left">
              
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                return (
                  <div 
                    key={msg.id} 
                    className={`flex items-start gap-3.5 ${!isBot ? "flex-row-reverse" : ""}`}
                  >
                    {/* Sender Avatar */}
                    <div className={`p-2 rounded-xl flex-shrink-0 ${
                      isBot 
                        ? "bg-brand-purple/10 text-brand-purple border border-brand-purple/20" 
                        : "bg-brand-pink/10 text-brand-pink border border-brand-pink/20"
                    }`}>
                      {isBot ? <Scissors className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Chat Bubble card */}
                    <div className={`max-w-[80%] rounded-2xl p-4 text-left border ${
                      isBot 
                        ? "bg-white border-black/5 text-[#1C1C1C] shadow-xs" 
                        : "bg-gradient-to-br from-brand-purple/15 to-brand-pink/10 border-brand-purple/10 text-[#1C1C1C] shadow-xs"
                    }`}>
                      {/* Formatted body */}
                      <div className="space-y-1 text-left">
                        {renderMarkdown(msg.content)}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Loader Pulsating State */}
              {isLoading && (
                <div className="flex items-start gap-3.5 text-left">
                  <div className="p-2 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-brand-purple flex-shrink-0">
                    <Bot className="w-4 h-4 animate-bounce" />
                  </div>
                  <div className="max-w-[80%] rounded-2xl p-4 bg-white border border-black/5 text-left text-xs sm:text-sm text-[#1C1C1C]/50 flex flex-col gap-1.5 animate-pulse">
                    <div className="flex items-center gap-2 text-left">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-ping" />
                      <span className="font-semibold text-brand-purple text-xs text-left">Stylist is curating combinations...</span>
                    </div>
                    <div className="h-3 w-48 bg-black/5 rounded" />
                    <div className="h-3 w-36 bg-black/5 rounded" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions & Text Input area */}
            <div className="p-4 border-t border-black/5 bg-white space-y-3 text-left">
              
              {/* Suggestion tags (visible when only 1 message exists) */}
              {messages.length === 1 && (
                <div className="space-y-1.5 text-left">
                  <p className="text-[10px] text-[#1C1C1C]/40 tracking-wider uppercase font-semibold text-left">Suggested queries:</p>
                  <div className="flex flex-col gap-1.5 text-left">
                    {SUGGESTED_PROMPTS.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(p)}
                        className="text-left text-xs text-[#1C1C1C]/85 hover:text-brand-purple bg-[#F8F8F8] hover:bg-brand-purple/5 border border-black/5 hover:border-brand-purple/20 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between"
                      >
                        <span className="text-left">{p}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-pink" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Input form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex items-center gap-2 bg-[#F8F8F8] border border-black/10 focus-within:border-brand-pink/40 rounded-2xl p-1 px-3 transition-all text-left"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about wig density, face shape, care..."
                  className="bg-transparent text-sm text-[#1C1C1C] placeholder-[#1C1C1C]/40 focus:outline-none w-full py-2.5 text-left"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="p-2.5 bg-gradient-to-r from-brand-purple to-brand-pink rounded-xl text-white hover:opacity-95 transition-all transform hover:scale-105 disabled:opacity-50 disabled:scale-100 cursor-pointer flex-shrink-0"
                >
                  <Send className="w-4 h-4 text-white animate-none" />
                </button>
              </form>

              {/* Footer text */}
              <p className="text-[9px] text-[#1C1C1C]/40 text-center uppercase tracking-widest flex items-center justify-center gap-1.5">
                <AlertCircle className="w-3 h-3 text-brand-purple" />
                Real-time recommendations curated by Gemini AI
              </p>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
