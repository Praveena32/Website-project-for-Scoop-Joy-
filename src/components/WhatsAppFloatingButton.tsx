"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, Phone } from "lucide-react";

export function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [msg, setMsg] = useState("");

  const parlourNumber = "94112345678"; // Sri Lankan parlour number

  const quickMessages = [
    "Hi Scoop & Joy! What are today's freshly churned flavors? 🍨",
    "Hello! I'd like to ask about table reservations for tonight. 🛋️",
    "Hi! Do you have vegan or dairy-free options available today? 🍓",
    "Hello! How do I book the Ice Cream Cart for an event? 🎈",
  ];

  const handleSendCustom = (textToSend?: string) => {
    const message = textToSend || msg || "Hi Scoop & Joy! I'd like to ask a question.";
    const url = `https://wa.me/${parlourNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setIsOpen(false);
    setMsg("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-3 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden"
          >
            {/* WHATSAPP HEADER */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">
                  🍦
                </div>
                <div>
                  <h4 className="font-extrabold text-sm">Scoop & Joy Parlour</h4>
                  <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                    <span>Online · Quick Pickup & Inquiries</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 text-white flex items-center justify-center transition"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* CHAT BODY */}
            <div className="p-4 bg-emerald-50/30 space-y-3">
              <div className="bg-white p-3 rounded-2xl rounded-tl-xs shadow-2xs border border-emerald-100 text-xs text-gray-700">
                <p className="font-bold text-emerald-900 mb-1">
                  👋 Welcome to Scoop & Joy!
                </p>
                <p>
                  How can we make your day sweeter? Choose a quick question below or send us a message directly!
                </p>
              </div>

              <div className="space-y-1.5 pt-1">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                  Quick Questions
                </p>
                {quickMessages.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendCustom(q)}
                    className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-100/80 text-[11px] text-gray-700 font-medium transition flex items-center justify-between group"
                  >
                    <span className="truncate">{q}</span>
                    <Send className="w-3 h-3 text-emerald-600 opacity-0 group-hover:opacity-100 transition shrink-0 ml-1" />
                  </button>
                ))}
              </div>

              {/* INPUT BOX */}
              <div className="pt-2 flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendCustom()}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-emerald-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 bg-white"
                />
                <button
                  type="button"
                  onClick={() => handleSendCustom()}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center transition shadow-md shadow-emerald-600/20"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING TRIGGER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-emerald-600/35 hover:shadow-emerald-600/50 hover:scale-105 active:scale-95 transition-all group"
      >
        <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline">WhatsApp Order & Chat</span>
        <span className="sm:hidden">WhatsApp</span>
      </button>
    </div>
  );
}
