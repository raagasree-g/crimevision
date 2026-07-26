import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { BriefingMessage } from '../types';
import { INITIAL_BRIEFING_MESSAGES } from '../data/mockData';

export const AiBriefingView: React.FC = () => {
  const [messages, setMessages] = useState<BriefingMessage[]>(INITIAL_BRIEFING_MESSAGES);
  const [inputQuery, setInputQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSendMessage = () => {
    if (!inputQuery.trim()) return;

    const userMsg: BriefingMessage = {
      id: `msg-${Date.now()}`,
      sender: 'OFFICER',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: inputQuery,
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentQuery = inputQuery;
    setInputQuery('');
    setIsGenerating(true);

    setTimeout(() => {
      let aiText = `Understood, Commander. Analyzing CrimeVision AI database regarding "${currentQuery}"...`;
      let aiBullets: string[] = [];

      if (currentQuery.toLowerCase().includes('bellary') || currentQuery.toLowerCase().includes('hotspot')) {
        aiText = 'Tactical Intelligence Synthesis for Bellary Sector:';
        aiBullets = [
          '📍 Burglary Surge Expected: +32% increase predicted over festival long weekend.',
          '🚨 Active M.O.: Nighttime shutter padlock torch-cutting ring flagged.',
          '🛡️ Action: 4 Extra Patrol Units dispatched; Thermal ALPR cameras active at Gate 2 & 4.',
        ];
      } else if (currentQuery.toLowerCase().includes('gang') || currentQuery.toLowerCase().includes('kala')) {
        aiText = 'Criminal Syndicate Status Report — Vikram "Kala" Singh Network:';
        aiBullets = [
          '👤 Leader: Vikram "Kala" Singh (7 Active Red Warrants).',
          '📱 Intercept: Cell tower pings place burner phone near Belagavi border checkpoint.',
          '🔗 Network Nodes: 3 sub-agents, 18 mule bank accounts, 1 getaway SUV (KA-05-MJ-9911).',
        ];
      } else {
        aiBullets = [
          '✔ Multi-district crime database query executed successfully.',
          '✔ Zero abnormal weapon activity detected in past 60 minutes.',
          '✔ 42 CCTV feeds actively processing computer vision threat detection.',
        ];
      }

      const aiReply: BriefingMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'AI_ASSISTANT',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: aiText,
        bullets: aiBullets,
      };

      setMessages((prev) => [...prev, aiReply]);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-[10px] font-bold border border-[#D4D4D8]/30">
                MODULE 12
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                AI Intelligence Briefing Feed (Conversational Assistant)
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              ChatGPT-style Daily Morning Executive Summary & Conversational Intelligence Query
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Gemini Intelligence Model Standby</span>
        </div>
      </div>

      {/* Chat Messages Feed */}
      <div className="glass rounded-2xl p-5 border border-white/10 space-y-4 min-h-[420px] flex flex-col justify-between">
        <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2">
          {messages.map((msg) => {
            const isAI = msg.sender === 'AI_ASSISTANT';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 text-xs ${isAI ? 'items-start' : 'items-start flex-row-reverse'}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                    isAI
                      ? 'bg-[#D4D4D8]/10 text-[#D4D4D8] border-[#D4D4D8]/30'
                      : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/30'
                  }`}
                >
                  {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div
                  className={`p-4 rounded-2xl max-w-2xl border space-y-2 ${
                    isAI
                      ? 'bg-black/60 border-white/10 text-zinc-200'
                      : 'bg-[#D4D4D8]/15 border-[#D4D4D8]/30 text-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 border-b border-white/5 pb-1">
                    <span className="font-bold">{isAI ? 'CrimeVision AI Assistant' : 'Commander'}</span>
                    <span>{msg.time}</span>
                  </div>

                  <p className="leading-relaxed font-sans text-xs">{msg.text}</p>

                  {msg.bullets && (
                    <div className="space-y-1.5 pt-1 font-mono text-[11px]">
                      {msg.bullets.map((b, i) => (
                        <div key={i} className="p-2 rounded bg-white/5 border border-white/5 text-zinc-200">
                          {b}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isGenerating && (
            <div className="flex items-center gap-2 text-xs text-[#D4D4D8] animate-pulse">
              <Sparkles className="w-4 h-4" />
              <span>CrimeVision AI is querying neural database...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="flex items-center gap-2 pt-3 border-t border-white/10">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask AI assistant (e.g., 'What are high risk areas in Bellary today?' or 'Status of Vikram Kala gang')..."
            className="flex-1 p-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4D4D8]"
          />
          <button
            type="button"
            onClick={handleSendMessage}
            className="p-3 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold hover:bg-[#D4D4D8]/90 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
