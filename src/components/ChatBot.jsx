import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import resumeData from '../data/resumeData';
import avatarImg from '../assets/images/avatar.png';

const mockResponses = {
  skills:
    "Harshil is proficient in React, Next.js, FastAPI, Spring Boot, C++, Python, Java, and JavaScript. He has deep expertise in AI/LLM integration with Gemini LLM, LangChain, LangGraph, and HuggingFace Transformers. On the cloud side, he works with Docker, GCP, and Azure.",
  experience:
    "Harshil currently works as a Full Stack Developer (Specialist) at PwC on a Google engagement, where he owns the frontend architecture for an AI-powered invoice validation platform and built an LLM-powered validation system using Gemini and FastAPI. Previously, he interned at Paytm building Spring Boot microservices for their task assignment engine.",
  projects:
    "Harshil co-built Readdio — an AI-powered news app on the Play Store that delivers AI-generated summaries and quizzes for UPSC current affairs, processing 800+ articles per day. He also built Emotunes, a real-time emotion recognition system using CNNs that generates personalized Spotify playlists based on your mood.",
  tech: "His go-to stack is React for frontend, FastAPI for backend, and LangChain + Gemini for AI pipelines. He's also experienced with Spring Boot, Docker, GCP, and has strong fundamentals in DSA and system design — he's an ICPC Regionalist ranked Top 100!",
  google:
    "At PwC (Client: Google), Harshil owns the frontend architecture for an AI-powered invoice validation platform with 30+ reusable React components. He drove the LLM-powered validation system using Gemini and FastAPI, automating a month-long manual workflow to hours with 90%+ accuracy. He also refactored C++ components in Google Search internal tooling, reducing query latency by 12%.",
  default:
    "Great question! Feel free to ask about Harshil's skills, his experience at Google/PwC and Paytm, his projects like Readdio and Emotunes, or his preferred tech stack. You can also reach out directly via the contact form!",
};

function getResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('skill') || lower.includes('tech stack') || lower.includes('top'))
    return mockResponses.skills;
  if (lower.includes('google') || lower.includes('pwc') || lower.includes('pricewaterhouse'))
    return mockResponses.google;
  if (lower.includes('experience') || lower.includes('work') || lower.includes('career'))
    return mockResponses.experience;
  if (lower.includes('project') || lower.includes('built') || lower.includes('portfolio'))
    return mockResponses.projects;
  if (lower.includes('tech') || lower.includes('stack') || lower.includes('prefer'))
    return mockResponses.tech;
  return mockResponses.default;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: resumeData.chatbot.greeting },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { type: 'user', text }]);
    setInput('');
    setIsTyping(true);
    setShowSuggestions(false);

    // Simulate response delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { type: 'bot', text: getResponse(text) },
      ]);
    }, 1200 + Math.random() * 800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating trigger button with avatar */}
      <div className="chatbot-trigger-wrapper">
        <motion.button
          className="chatbot-trigger"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
          aria-label="Toggle chat"
          id="chatbot-trigger"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="chatbot-trigger-icon"
              >
                <X size={26} />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="chatbot-trigger-avatar"
              >
                <img src={avatarImg} alt="Chat with Harshil" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notification bubble */}
          {!isOpen && (
            <span className="chatbot-badge">
              <MessageCircle size={12} />
            </span>
          )}
        </motion.button>
        {/* Tooltip */}
        {!isOpen && (
          <span className="chatbot-tooltip">Chat with Harshil 💬</span>
        )}
      </div>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            id="chatbot-window"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-header-info">
                <div className="chatbot-avatar">
                  <img src={avatarImg} alt="Harshil" />
                </div>
                <div className="chatbot-header-text">
                  <h4>AI Portfolio Assistant</h4>
                  <p>Online — Ask me anything</p>
                </div>
              </div>
              <button
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`chat-message ${msg.type}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.text}
                </motion.div>
              ))}

              {isTyping && (
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {showSuggestions && (
              <div className="chat-suggestions">
                {resumeData.chatbot.suggestions.map((s) => (
                  <button
                    key={s}
                    className="chat-suggestion"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form className="chatbot-input-area" onSubmit={handleSubmit}>
              <input
                type="text"
                className="chatbot-input"
                placeholder="Ask about my skills, experience..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                id="chatbot-input"
              />
              <button
                type="submit"
                className="chatbot-send"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
