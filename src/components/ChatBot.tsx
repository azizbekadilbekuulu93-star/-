import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  Trash2, 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  Stethoscope, 
  ArrowRight,
  Smile,
  Maximize2,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewPulse, setHasNewPulse] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested preset questions in Kyrgyz
  const suggestionChips = [
    { label: '📍 Дарегиңиз?', query: 'Клиника кайсы жерде жайгашкан (дареги)?' },
    { label: '🩺 Дарыгерлер кимдер?', query: 'Мука заманбап кызмат көрсөткөн дарыгерлер кимдер?' },
    { label: '💰 Баалар кандай?', query: 'Баалар тизмесин жана кызматтарды айтып бериңиз' },
    { label: '👩‍⚕️ Нургиза айым жөнүндө', query: 'Дарыгер Нургиза Орозмамат кызы тууралуу маалымат бериңизчи' },
    { label: '📞 Телефон номерлер?', query: 'Клиниканын телефондору жана график убактысы кандай?' }
  ];

  // Initialize or load conversation from session storage or local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('dent_house_chat_history');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Map timestamps back to Date objects
        setMessages(parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        })));
      } else {
        // Welcome message in Kyrgyz
        const welcome: ChatMessage = {
          id: 'welcome',
          role: 'assistant',
          content: 'Саламатсызбы! Мен "Dent House" Ош стоматологиясынын акылдуу жардамчы чат-ботумун. Сизге дарегибиз, бааларыбыз же дарыгерлерибиз тууралуу кандай маалымат керек? Сурооңузду жазыңыз же төмөнкү даяр баскычтарды тандаңыз! 😊',
          timestamp: new Date()
        };
        setMessages([welcome]);
      }
    } catch (e) {
      console.warn('Could not restore chat history:', e);
    }
  }, []);

  // Save changes to localStorage
  const saveHistory = (updated: ChatMessage[]) => {
    try {
      localStorage.setItem('dent_house_chat_history', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save chat history:', e);
    }
  };

  // Scroll to bottom helper
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, isOpen]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: userText.trim(),
      timestamp: new Date()
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    saveHistory(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        })
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: data.text || 'Кечиресиз, техникалык ката кетти. Кайра аракет кылып көрүңүз.',
        timestamp: new Date()
      };

      const finalMessages = [...newMessages, assistantMsg];
      setMessages(finalMessages);
      saveHistory(finalMessages);
    } catch (error) {
      console.error('Error communicating with backend:', error);
      const errMsg: ChatMessage = {
        id: `msg-${Date.now() + 2}`,
        role: 'assistant',
        content: 'Кечиресиз, интернет байланышында же серверде мүчүлүштүк болду. Бирок кабатыр болбоңуз, Ош шаары, Раззаков 30/1 дарегиндеги клиникабызга түздөн-түз чалып же онлайн жазылып койсоңуз болот!',
        timestamp: new Date()
      };
      const finalErrMessages = [...newMessages, errMsg];
      setMessages(finalErrMessages);
      saveHistory(finalErrMessages);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (confirm('Сүйлөшүү тарыхын тазалоону каалайсызбы?')) {
      const welcome: ChatMessage = {
        id: 'welcome',
        role: 'assistant',
        content: 'Сүйлөшүү тазаланды. Сизге дагы кандайча суроолор боюнча жардам бере алам? 😊',
        timestamp: new Date()
      };
      setMessages([welcome]);
      localStorage.removeItem('dent_house_chat_history');
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Dynamic Popover Chat Bubble */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-[420px] sm:w-[410px] h-[550px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden mb-4"
          >
            {/* Chatbot Header */}
            <div className="bg-gradient-to-r from-teal-600 to-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md border border-white/20 relative">
                  <Bot className="w-5 h-5 text-teal-300" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm tracking-tight flex items-center gap-1.5 leading-none">
                    <span>Dent House AI Жардамчы</span>
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                  </h3>
                  <span className="text-[10px] text-teal-200/80 font-bold uppercase tracking-wide">
                    Кеңешчи Чат-Бот
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={handleClearChat}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
                  title="Тарыхты тазалоо"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
                  title="Жабуу"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Notification Bar */}
            <div className="bg-slate-50 border-b border-slate-100 px-4 py-1.5 flex items-center justify-between text-[11px] font-bold text-slate-500">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-teal-600" />
                <span>Иштөө убактысы: Күн сайын 09:00 - 20:00</span>
              </div>
              <span className="text-emerald-600 flex items-center gap-0.5">
                ● Ошто онлайн
              </span>
            </div>

            {/* Chat message streams list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg) => {
                const isBot = msg.role === 'assistant';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isBot ? 'justify-start' : 'justify-end'} items-start gap-2.5`}
                  >
                    {isBot && (
                      <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-teal-600" />
                      </div>
                    )}
                    <div className="max-w-[80%] flex flex-col space-y-1">
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed font-semibold ${
                          isBot
                            ? 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-tl-none'
                            : 'bg-teal-600 text-white shadow-md shadow-teal-600/10 rounded-tr-none'
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-[9px] text-slate-400 font-bold self-end px-1">
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Loader assistant visual indicator */}
              {isLoading && (
                <div className="flex justify-start items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center animate-bounce">
                    <Bot className="w-4 h-4 text-teal-600" />
                  </div>
                  <div className="bg-white px-3 py-2.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-1.5 rounded-tl-none">
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-75" />
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-150" />
                    <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-220" />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip.query)}
                  className="px-2.5 py-1 bg-white hover:bg-teal-50 border border-slate-150 rounded-full text-[10px] font-bold text-slate-600 hover:text-teal-700 hover:border-teal-300 transition-colors shrink-0 cursor-pointer shadow-sm"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Input Form Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 border-t border-slate-100 bg-white flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Клиника тууралуу сурооңуз..."
                className="flex-1 h-10 px-4 rounded-xl bg-slate-50 border border-slate-205 focus:ring-1 focus:ring-teal-500 outline-none text-xs font-semibold"
                maxLength={300}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 rounded-xl bg-teal-600 hover:bg-teal-700 text-white disabled:bg-slate-100 disabled:text-slate-400 font-extrabold flex items-center justify-center transition-colors shadow-md shadow-teal-600/10 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Trigger Action Button */}
      <div className="relative">
        {/* Pulse circular effect to guide attention */}
        {hasNewPulse && !isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 border-white animate-ping z-10" />
        )}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setHasNewPulse(false);
          }}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-teal-500/25 relative group cursor-pointer border border-teal-400"
          title="Dent House AI Чат-бот"
          id="chatbot-floating-trigger"
        >
          {isOpen ? (
            <Minus className="w-6 h-6" />
          ) : (
            <MessageCircle className="w-6 h-6 animate-pulse" />
          )}

          {/* Micro hover popover hint in Kyrgyz */}
          {!isOpen && (
            <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
              💬 Чат-ботубуз жардамга даяр!
            </span>
          )}
        </button>
      </div>

    </div>
  );
};
