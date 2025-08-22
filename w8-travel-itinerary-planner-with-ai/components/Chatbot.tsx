import React, { useState } from 'react';

const Chatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; text: string }[]>([
    { role: 'bot', text: 'Hey traveler! I am Scout, your backpack buddy. Need help?' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { role: 'user', text: input.trim() }, { role: 'bot', text: 'Thanks! I will pass that to the planner 🤝' }]);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button onClick={() => setOpen((v) => !v)} className="btn-ripple w-12 h-12 rounded-full grid place-items-center bg-gradient-to-r from-sky-500 to-amber-500 text-white shadow-lg">
        🎒
      </button>
      {open && (
        <div className="mt-3 w-80 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
            <span className="text-xl">🧭</span>
            <div>
              <div className="text-sm font-semibold">Scout</div>
              <div className="text-xs text-slate-500">Your backpack guide</div>
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto px-4 py-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`${m.role === 'bot' ? 'text-slate-700 dark:text-slate-200' : 'text-slate-600 dark:text-slate-300 text-right'}`}>{m.text}</div>
            ))}
          </div>
          <div className="flex items-center gap-2 px-3 py-3 border-t border-slate-200 dark:border-slate-700">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} className="flex-1 bg-white/70 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none" placeholder="Ask about your trip..." />
            <button onClick={send} className="px-3 py-2 rounded-lg bg-sky-500 text-white">Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;


