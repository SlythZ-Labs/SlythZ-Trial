import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";
import { sendEmailViaBackendAPI, IChatTicketPayload } from "@/lib/integrations/email";

// ─── Types ──────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: "bot" | "user";
  text: string;
  timestamp: Date;
}

// ─── Response Engine ─────────────────────────────────────────────────────────

const QUICK_REPLIES = [
  "Our Services",
  "Request a Quote",
  "Contact the Team",
  "Careers at SlythZ",
  "About the Company",
];

function generateResponse(input: string): string {
  const q = input.toLowerCase();

  if (/\b(hi|hello|hey|howdy|greetings)\b/.test(q))
    return "Hey there! 👋 Welcome to SlythZ. I'm your AI assistant. How can I help you today?";

  if (/servi(ce|ces)|what do you (do|offer)|solutions|tech/.test(q))
    return "We offer a wide range of technology solutions including:\n\n• **AI & Machine Learning** — intelligent automation and predictive analytics\n• **Cloud Infrastructure** — scalable, secure cloud deployments\n• **Custom Software** — bespoke applications tailored to your business\n• **Cybersecurity** — protecting your digital assets\n• **Data Engineering** — pipelines, warehouses, and analytics\n\nWould you like to know more about any specific service?";

  if (/pric(e|es|ing)|cost|budget|quot(e|ing)|rate|fee/.test(q))
    return "Our pricing is tailored to each project's scope and requirements. We offer:\n\n• Discovery calls (free)\n• Fixed-price project packages\n• Flexible retainer engagements\n\nHead over to our **Contact** page or click below to get a personalised quote from our team. 🚀";

  if (/contact|reach|email|talk|speak|call|meet/.test(q))
    return "You can reach us through our **Contact page** at slythz.com/contact.\n\nOur team typically responds within 24 hours on business days. We'd love to hear from you! 💬";

  if (/career|job|hire|hiring|vacanci|work (with|for|at)|join/.test(q))
    return "We're always looking for talented individuals to join the SlythZ family! 🌟\n\nVisit our **Careers page** to browse open positions and submit your application. We value passion, innovation, and a growth mindset.";

  if (/about|who (are|is)|company|team|founded|history|story/.test(q))
    return "SlythZ is a forward-thinking technology company dedicated to transforming businesses through cutting-edge digital solutions. 🔮\n\nWith 2+ years of building and 50+ projects delivered, we combine deep technical expertise with creative vision to help our clients lead in their industries.";

  if (/ai|machine learning|ml|artificial intelligence|automation/.test(q))
    return "Our AI & ML practice helps businesses harness the power of intelligent automation, predictive modelling, and natural language processing. 🤖\n\nFrom proof-of-concept to production deployment, we guide you every step of the way.";

  if (/cloud|aws|azure|gcp|infrastructure|hosting|devops/.test(q))
    return "We design and manage cloud infrastructure on AWS, Azure, and GCP, ensuring your systems are scalable, resilient, and cost-optimised. ☁️\n\nWe also handle CI/CD pipelines, containerisation (Docker/Kubernetes), and DevOps best practices.";

  if (/security|cybersec|hack|vulnerab|pentest|protect/.test(q))
    return "Our cybersecurity team offers comprehensive protection including:\n\n• Penetration testing\n• Security audits\n• Incident response\n• Compliance consulting (GDPR, ISO 27001)\n\nYour data security is our priority. 🔒";

  if (/data|analytics|dashboard|report|insight|warehouse|pipeline/.test(q))
    return "We build end-to-end data solutions — from raw data ingestion to beautiful dashboards and actionable insights. 📊\n\nOur stack includes dbt, Apache Spark, BigQuery, Snowflake, Power BI, and more.";

  if (/thank|thanks|appreciate|great|awesome|helpful/.test(q))
    return "You're very welcome! 😊 Don't hesitate to ask if you need anything else. We're always here to help at SlythZ!";

  if (/bye|goodbye|see you|take care|later/.test(q))
    return "Goodbye! 👋 It was great chatting with you. Feel free to come back anytime. Have a wonderful day!";

  return "That's a great question! For detailed information, I'd recommend reaching out to our team directly via the **Contact page** — they'll be able to give you the most accurate and personalised answer. Is there anything else I can help you with?";
}

// ─── Typing Indicator ────────────────────────────────────────────────────────

const TypingIndicator = () => (
  <div className="flex items-end gap-2 mb-3">
    <div className="chatbot-avatar bot">
      <Bot size={13} />
    </div>
    <div className="chatbot-bubble bot">
      <span className="chatbot-typing">
        <span className="chatbot-typing-dot" />
        <span className="chatbot-typing-dot" />
        <span className="chatbot-typing-dot" />
      </span>
    </div>
  </div>
);

// ─── Message Bubble ───────────────────────────────────────────────────────────

const MessageBubble = ({ message }: { message: Message }) => {
  const isBot = message.role === "bot";
  const formattedText = message.text.split("\n").map((line, i) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <span key={i}>
        {parts.map((p, j) =>
          j % 2 === 1 ? <strong key={j}>{p}</strong> : p
        )}
        {i < message.text.split("\n").length - 1 && <br />}
      </span>
    );
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-end gap-2 mb-3 ${isBot ? "" : "flex-row-reverse"}`}
    >
      <div className={`chatbot-avatar ${isBot ? "bot" : "user"}`}>
        {isBot ? <Bot size={13} /> : <User size={13} />}
      </div>
      <div className={`chatbot-bubble ${isBot ? "bot" : "user"}`}>
        {formattedText}
      </div>
    </motion.div>
  );
};

// ─── ChatBot ─────────────────────────────────────────────────────────────────

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hey! 👋 I'm Slythia, your SlythZ AI assistant. Ask me anything about our services, pricing, or team — or pick a topic below.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setHasNewMessage(false);
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    
    // If user sent messages, save session
    const hasUserMessages = messages.some(m => m.role === 'user');
    if (hasUserMessages) {
      const payload: IChatTicketPayload = {
        sessionId: Math.random().toString(36).substring(2, 10),
        timestamp: new Date().toISOString(),
        conversationHistory: messages.map(m => ({
          role: m.role === 'bot' ? 'assistant' : 'user',
          text: m.text
        }))
      };
      
      // Fire and forget
      sendEmailViaBackendAPI('/api/v1/chatbot', payload).catch(console.error);
    }
  }, [messages]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return;

      const userMsg: Message = {
        id: Date.now().toString(),
        role: "user",
        text: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInputValue("");
      setShowQuickReplies(false);
      setIsTyping(true);

      const delay = 900 + Math.random() * 600;
      setTimeout(() => {
        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "bot",
          text: generateResponse(text),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
        if (!isOpen) setHasNewMessage(true);
      }, delay);
    },
    [isOpen]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  return (
    <>
      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chatbot-panel"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="chatbot-panel"
            role="dialog"
            aria-label="SlythZ Customer Chat"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-header-info">
                <div className="chatbot-status-dot" />
                <div>
                  <p className="chatbot-header-name">Slythia</p>
                  <p className="chatbot-header-sub">SlythZ AI · Online</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="chatbot-brand-pill">
                  <Sparkles size={10} />
                  <span>AI</span>
                </div>
                <button
                  onClick={handleClose}
                  className="chatbot-close-btn"
                  aria-label="Close chat"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="chatbot-messages" id="chatbot-messages">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}

              {/* Quick Replies */}
              <AnimatePresence>
                {showQuickReplies && !isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="chatbot-quick-replies"
                  >
                    {QUICK_REPLIES.map((reply) => (
                      <button
                        key={reply}
                        onClick={() => handleQuickReply(reply)}
                        className="chatbot-quick-btn"
                      >
                        {reply}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="chatbot-input-area">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type a message…"
                className="chatbot-input"
                aria-label="Chat message input"
                maxLength={300}
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="chatbot-send-btn"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Toggle Button ── */}
      <motion.button
        onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
        className={`chatbot-toggle ${isOpen ? "open" : ""}`}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <MessageCircle size={22} />

        {/* Notification dot */}
        <AnimatePresence>
          {hasNewMessage && !isOpen && (
            <motion.span
              key="notif"
              className="chatbot-notif-dot"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            />
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
};

export default ChatBot;
