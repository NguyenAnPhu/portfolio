"use client";

import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import { AnimatePresence,motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "model";
  text: string;
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "Hello! I'm Nguyễn An Phú's AI assistant. How can I help you learn about his experience, skills, or projects?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");

    const newMessages: Message[] = [...messages, { role: "user", text: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const history = messages
        .filter((_, index) => index > 0) // Skip default model message
        .map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessages(prev => [...prev, { role: "model", text: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: "model", text: data.error || "An error occurred. Please try again." }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: "model", text: "Unable to connect to the server. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div suppressHydrationWarning className="fixed right-4 bottom-[10%] sm:right-6 z-50 flex flex-col items-end max-w-[calc(100vw-2rem)]">
      {/* Chat Box Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 sm:mb-4 flex h-[460px] sm:h-[500px] max-h-[calc(100vh-6rem)] w-[calc(100vw-2rem)] sm:w-[380px] md:w-[400px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-signal" />
                <span className="font-mono text-xs tracking-[0.16em] text-foreground uppercase">
                  assistant
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                aria-label="Close Chat"
              >
                <CloseIcon sx={{ fontSize: 16 }} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`flex max-w-[85%] items-end gap-2 ${
                      msg.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                        msg.role === "user"
                          ? "bg-brand-600 text-white"
                          : "border border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <PersonIcon sx={{ fontSize: 15 }} />
                      ) : (
                        <SmartToyIcon sx={{ fontSize: 15 }} />
                      )}
                    </div>
                    <div
                      className={`rounded-lg px-3.5 py-2.5 text-sm ${
                        msg.role === "user"
                          ? "bg-brand-600 text-white"
                          : "border border-border bg-muted text-foreground"
                      }`}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-end gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-muted-foreground">
                      <SmartToyIcon sx={{ fontSize: 15 }} />
                    </div>
                    <div className="flex gap-1.5 rounded-lg border border-border bg-muted px-3.5 py-3">
                      <motion.div
                        className="h-1.5 w-1.5 rounded-full bg-brand-500"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="h-1.5 w-1.5 rounded-full bg-brand-500"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="h-1.5 w-1.5 rounded-full bg-brand-500"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="border-t border-border p-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Phú..."
                  className="flex-1 rounded-md border border-border bg-muted/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-brand-400 focus:outline-none"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-600 text-white transition-colors hover:bg-brand-700 disabled:opacity-40 disabled:hover:bg-brand-600 cursor-pointer"
                >
                  <SendIcon sx={{ fontSize: 17 }} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Toggle FAB Button */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 flex h-12 w-12 items-center justify-center rounded-lg border border-brand-500/40 bg-brand-600 text-white shadow-xl transition-colors duration-200 hover:bg-brand-700 cursor-pointer"
        aria-label={isOpen ? "Close Chat" : "Open Chat"}
      >
        <motion.div
          key={isOpen ? "close" : "chat"}
          initial={{ rotate: -45, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 45, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.18 }}
        >
          {isOpen ? <CloseIcon sx={{ fontSize: 20 }} /> : <ChatIcon sx={{ fontSize: 20 }} />}
        </motion.div>
      </motion.button>
    </div>
  );
}
