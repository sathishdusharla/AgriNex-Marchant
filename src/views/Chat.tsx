import React, { useState } from 'react';
import { MainView } from '../types';
import { Search, Info, Phone, Video, MoreVertical, Image as ImageIcon, Paperclip, Mic, Send, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const mockChats = [
  { id: '1', name: 'Venkat Rao', crop: 'Basmati Rice', lastMsg: 'I have uploaded the quality certificates.', time: '10:45 AM', unread: 2 },
  { id: '2', name: 'Ramesh Patel', crop: 'Organic Cotton', lastMsg: 'Sir, price is fixed at 7100/Q.', time: 'Yesterday', unread: 0 },
  { id: '3', name: 'Anil Kumar', crop: 'Soya Bean', lastMsg: 'Logistics dispatched. Check location.', time: 'May 28', unread: 0 }
];

export default function Chat({ navigate }: { navigate: (view: MainView) => void }) {
  const [activeChat, setActiveChat] = useState<string | null>(null);

  if (activeChat) {
    const chat = mockChats.find(c => c.id === activeChat);
    return <ChatWindow chat={chat} onBack={() => setActiveChat(null)} />;
  }

  return (
    <div className="flex-1 flex flex-col bg-white relative h-full">
      <div className="px-5 pt-6 pb-4 border-b border-slate-100 z-10 sticky top-0 shadow-sm bg-white">
        <h1 className="text-2xl font-display font-bold text-slate-900 mb-4">Messages</h1>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search farmers or crops..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 font-medium text-sm text-slate-800 outline-none focus:border-emerald-500 shadow-inner"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-32">
        {mockChats.map(chat => (
          <button 
            key={chat.id} 
            onClick={() => setActiveChat(chat.id)}
            className="w-full flex items-center gap-4 px-5 py-4 border-b border-slate-50 hover:bg-slate-50 transition-colors text-left"
          >
            <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-xl border-2 border-emerald-500 shrink-0">
               {chat.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
               <div className="flex justify-between items-center mb-1">
                 <h3 className="font-bold text-slate-900 truncate">{chat.name}</h3>
                 <span className={`text-[10px] font-bold ${chat.unread > 0 ? 'text-emerald-600' : 'text-slate-400'}`}>{chat.time}</span>
               </div>
               <div className="text-xs font-bold text-slate-400 mb-0.5">{chat.crop}</div>
               <p className={`text-sm truncate ${chat.unread > 0 ? 'font-bold text-slate-800' : 'text-slate-500'}`}>{chat.lastMsg}</p>
            </div>
            {chat.unread > 0 && (
              <div className="w-5 h-5 bg-emerald-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center shrink-0">
                {chat.unread}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ChatWindow({ chat, onBack }: { chat: any, onBack: () => void }) {
  const [msg, setMsg] = useState('');

  return (
    <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="absolute inset-0 z-50 bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-100">
             <ChevronLeft className="w-6 h-6 text-slate-700" />
          </button>
          <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-lg border-2 border-emerald-500">
             {chat.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-bold text-slate-900 leading-tight block">{chat.name}</h2>
            <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full"><Phone className="w-5 h-5" /></button>
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full"><MoreVertical className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        <div className="flex justify-center mb-6">
           <span className="bg-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">Today</span>
        </div>

        {/* Incoming */}
        <div className="flex items-end gap-2 max-w-[85%]">
           <div className="bg-white border text-sm border-slate-200 text-slate-800 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
             Namaste sir. The Turmeric crop is ready for harvest next week.
           </div>
        </div>

        {/* Outgoing */}
        <div className="flex items-end justify-end gap-2 max-w-[85%] ml-auto">
           <div className="bg-emerald-600 border text-sm border-emerald-700 text-white px-4 py-3 rounded-2xl rounded-br-sm shadow-sm">
             Great. We are offering ₹13,500/Q for Grade A.
           </div>
        </div>

        {/* Incoming */}
        <div className="flex items-end gap-2 max-w-[85%]">
           <div className="bg-white border text-sm border-slate-200 text-slate-800 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
             I have uploaded the quality certificates. Please check.
           </div>
        </div>

        {/* Action Card Attached */}
        <div className="flex items-end justify-end gap-2 max-w-[90%] ml-auto mb-4">
           <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-br-sm shadow-sm w-64">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-2 mb-2">
                 <div className="bg-amber-100 p-2 rounded-lg"><Info className="w-5 h-5 text-amber-600" /></div>
                 <div>
                   <div className="font-bold text-xs text-slate-800">Counter Offer Drafted</div>
                   <div className="text-[10px] text-slate-500">₹13,800/Q for 50 Tons</div>
                 </div>
              </div>
              <button className="w-full bg-slate-900 text-white text-xs font-bold py-2 rounded-lg">Approve & Send</button>
           </div>
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-slate-200 p-3 sticky bottom-0 z-20" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 12px)' }}>
        <div className="flex items-end gap-2">
          <button className="p-3 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"><Paperclip className="w-5 h-5" /></button>
          
          <div className="flex-1 bg-slate-100 border border-slate-200 rounded-2xl flex items-end relative overflow-hidden focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
             <textarea 
               value={msg}
               onChange={(e) => setMsg(e.target.value)}
               placeholder="Type a message..." 
               className="w-full bg-transparent border-none py-3 pl-4 pr-10 max-h-32 min-h-[48px] outline-none text-sm text-slate-800 resize-none font-medium"
               rows={1}
             />
             <button className="absolute right-2 bottom-2 p-1.5 text-slate-400 hover:text-emerald-600"><Mic className="w-5 h-5" /></button>
          </div>

          <button className={`p-3 rounded-xl transition-colors ${msg.trim() ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 text-slate-400 pointer-events-none'}`}>
             <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
