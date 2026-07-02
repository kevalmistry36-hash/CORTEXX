import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Tv, Calendar, Trophy, MessageSquare, Hand, BarChart2, Edit3, Trash2, CheckCircle2, ChevronRight } from 'lucide-react';
import { showToast } from '../lib/toast';
import { LIVE_CLASSES, EVENTS, LEADERBOARD, DAILY_CHALLENGE } from '../data';
import { LiveClass, EventItem, LeaderboardUser } from '../types';

interface Props {
  onAddXP: (xp: number) => void;
  onAddCoins: (coins: number) => void;
}

export default function Community({ onAddXP, onAddCoins }: Props) {
  const [liveClasses, setLiveClasses] = useState<LiveClass[]>(LIVE_CLASSES);
  const [events, setEvents] = useState<EventItem[]>(EVENTS);
  const [activeClass, setActiveClass] = useState<LiveClass | null>(LIVE_CLASSES[0]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>(LEADERBOARD);

  // Live Class simulation states
  const [handRaised, setHandRaised] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [classChats, setClassChats] = useState<{ sender: string; text: string }[]>([
    { sender: 'Darshan Mehta', text: 'n8n webhook triggers are absolute game-changers.' },
    { sender: 'Anjali Desai', text: 'Can we integrate self-hosted PostgreSQL inside the database node?' }
  ]);
  const [activePoll, setActivePoll] = useState({
    question: 'Which visual AI tool offers the most precise camera styling parameters?',
    options: ['Midjourney v6', 'Leonardo Phoenix', 'Ideogram v2', 'Stable Diffusion 3'],
    votes: [45, 62, 28, 15],
    voted: false
  });

  // Whiteboard drawing canvas ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Initialize whiteboard canvas listeners
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#FF7A00';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.fillStyle = '#0F0F0F';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [activeClass]);

  // Simulate active class chats arriving periodically
  useEffect(() => {
    let interval: any;
    if (activeClass) {
      interval = setInterval(() => {
        const chatter = ['Riya Patel', 'Preet Shah', 'Sanya Gandhi', 'Aarav Patel'];
        const comments = [
          'Agreed! Highly recommended to lower temperature parameters.',
          'ElevenLabs voice cloning has become incredibly detailed recently.',
          'Is the QR validator verified using cryptographic tokens?',
          'The prompt formulas worked perfectly on Gemini Pro.'
        ];
        const randomChat = {
          sender: chatter[Math.floor(Math.random() * chatter.length)],
          text: comments[Math.floor(Math.random() * comments.length)]
        };
        setClassChats((prev) => [...prev.slice(-8), randomChat]);
      }, 7000);
    }
    return () => clearInterval(interval);
  }, [activeClass]);

  // Whiteboard actions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.beginPath();
      ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearWhiteboard = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0F0F0F';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const handleRegisterEvent = (id: string, price: string) => {
    setEvents(prev => prev.map(e => {
      if (e.id === id) {
        if (!e.registered) {
          onAddXP(50);
          onAddCoins(15);
          showToast(`Registered for ${e.title}! (Fee: ${price})`, 'success');
        }
        return { ...e, registered: !e.registered };
      }
      return e;
    }));
  };

  const handleSendLiveChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setClassChats((prev) => [...prev, { sender: 'Keval Mistry', text: chatMessage }]);
    setChatMessage('');
  };

  const handleVote = (index: number) => {
    if (activePoll.voted) return;
    const updatedVotes = [...activePoll.votes];
    updatedVotes[index] += 1;
    setActivePoll((prev) => ({ ...prev, votes: updatedVotes, voted: true }));
    onAddXP(20);
    onAddCoins(5);
  };

  const handleRaiseHand = () => {
    setHandRaised(!handRaised);
    if (!handRaised) {
      onAddXP(10);
      showToast('Hand Raised. Live instructor notified.', 'info');
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto text-white">
      {/* HEADER HEADER */}
      <div className="space-y-1 border-b border-white/5 pb-4">
        <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight">Community & Events Hub</h2>
        <p className="text-xs text-zinc-400 font-mono">LIVE WEBINARS, INTERACTIVE WHITEBOARDS, COMPETITIVE LEADERBOARDS</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: ACTIVE WEBINAR CLASSROOM CONSOLE (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {activeClass ? (
            <div className="bg-[#161616]/80 border border-white/5 rounded-3xl p-6 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/25 uppercase">
                    LIVE SYSTEM SYNERGY ACTIVE
                  </span>
                  <h3 className="text-md md:text-lg font-sans font-bold text-white mt-2">{activeClass.title}</h3>
                  <p className="text-xs text-zinc-400 font-mono mt-1">HOST: {activeClass.instructor} | ATTENDEES: {activeClass.attendeesCount} LIVE</p>
                </div>

                <div className="flex gap-2">
                  <button
                    id="raise_hand_btn"
                    onClick={handleRaiseHand}
                    className={`flex items-center gap-1.5 px-4 py-2 text-xs font-mono rounded-xl border transition-all ${
                      handRaised 
                        ? 'bg-orange-500 border-orange-400 text-black font-bold' 
                        : 'bg-black/40 border-zinc-800 text-zinc-300 hover:border-orange-500'
                    }`}
                  >
                    <Hand className="w-4 h-4" /> {handRaised ? 'HAND RAISED' : 'RAISE HAND'}
                  </button>
                </div>
              </div>

              {/* THREE COLUMN GRID INTERACTIVE TOOLS: Whiteboard (4 cols), Chat (4 cols), Poll (4 cols) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 1. COLLABORATIVE WHITEBOARD */}
                <div className="space-y-2 md:col-span-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-orange-400 flex items-center gap-1"><Edit3 className="w-3.5 h-3.5" /> BOARD SCRATCH</span>
                    <button
                      id="clear_board_btn"
                      onClick={clearWhiteboard}
                      className="text-[9px] font-mono text-zinc-500 hover:text-zinc-300 flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> CLEAR
                    </button>
                  </div>

                  <canvas
                    ref={canvasRef}
                    width={220}
                    height={160}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    className="w-full h-40 bg-[#0F0F0F] rounded-2xl border border-zinc-850 cursor-crosshair shadow-inner"
                  />
                  <p className="text-[9px] text-zinc-500 font-mono text-center">Click and drag inside board to draw</p>
                </div>

                {/* 2. CHAT STREAM */}
                <div className="space-y-2 md:col-span-1 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-orange-400 flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" /> CLASS FEEDBACK</span>
                  
                  <div className="h-40 bg-black/40 rounded-2xl border border-zinc-850 p-3 overflow-y-auto space-y-2.5 flex-1 max-h-40">
                    {classChats.map((cc, idx) => (
                      <div key={idx} className="text-[11px] leading-relaxed">
                        <span className="text-orange-400 font-bold font-sans block">{cc.sender}</span>
                        <span className="text-zinc-300 font-sans">{cc.text}</span>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleSendLiveChat} className="flex gap-1.5 bg-black/50 border border-zinc-800 p-1 rounded-xl mt-2">
                    <input
                      id="live_chat_input"
                      type="text"
                      placeholder="Comment..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      className="flex-1 bg-transparent px-2.5 py-1 text-[11px] focus:outline-none text-white"
                    />
                    <button
                      id="submit_live_chat"
                      type="submit"
                      className="px-2.5 bg-orange-500 text-black text-[10px] font-sans font-bold rounded-lg cursor-pointer"
                    >
                      SEND
                    </button>
                  </form>
                </div>

                {/* 3. INTERACTIVE POLLING */}
                <div className="space-y-2 md:col-span-1 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-orange-400 flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> REAL-TIME POLL</span>
                  
                  <div className="bg-black/40 border border-zinc-850 p-4 rounded-2xl space-y-3 flex-1 flex flex-col justify-center">
                    <h5 className="text-[11px] font-sans font-bold text-zinc-200 leading-snug">{activePoll.question}</h5>
                    
                    <div className="space-y-2">
                      {activePoll.options.map((opt, oIdx) => {
                        const totalVotes = activePoll.votes.reduce((a, b) => a + b, 0);
                        const percent = Math.round((activePoll.votes[oIdx] / totalVotes) * 100);

                        return (
                          <button
                            key={oIdx}
                            id={`poll_option_${oIdx}`}
                            onClick={() => handleVote(oIdx)}
                            className="w-full text-left text-[10px] font-sans p-2.5 bg-[#0F0F0F] rounded-xl border border-zinc-800 hover:border-orange-500/30 transition-all relative overflow-hidden flex justify-between items-center"
                          >
                            {activePoll.voted && (
                              <div 
                                className="absolute left-0 top-0 bottom-0 bg-orange-500/10 transition-all duration-500" 
                                style={{ width: `${percent}%` }}
                              />
                            )}
                            <span className="relative z-10 text-zinc-300 font-medium">{opt}</span>
                            {activePoll.voted && <span className="relative z-10 font-mono text-orange-400 font-bold">{percent}%</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-[#161616]/80 border border-white/5 rounded-3xl p-12 text-center text-zinc-500 font-mono text-xs">
              Select an active webinar node below to synchronize classroom telemetry.
            </div>
          )}

          {/* EVENTS & COUNTDOWN MATRIX */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> UPCOMING MASTERCLASSES & HACKATHONS
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((e) => (
                <div
                  key={e.id}
                  className="bg-[#161616]/75 border border-white/5 p-5 rounded-2xl flex flex-col justify-between hover:border-orange-500/20 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-full border border-orange-500/20">
                        {e.type.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">COUNTDOWN: {e.countdownDays} DAYS</span>
                    </div>

                    <h5 className="text-xs font-sans font-bold text-white">{e.title}</h5>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">{e.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-850 mt-4">
                    <span className="text-xs font-mono text-zinc-300 font-bold">Ticket: {e.price}</span>
                    <button
                      id={`register_event_${e.id}`}
                      onClick={() => handleRegisterEvent(e.id, e.price)}
                      className={`px-4 py-1.5 text-[10px] font-sans font-bold rounded-lg transition-all ${
                        e.registered 
                          ? 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                          : 'bg-orange-500 hover:bg-orange-600 text-black shadow-[0_0_15px_rgba(255,122,0,0.2)]'
                      }`}
                    >
                      {e.registered ? 'REGISTERED' : 'SECURE SEAT'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: COMPETITIVE LEADERBOARD & WEB TIMELINES (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* DAILY CHALLENGE */}
          <div className="p-5 bg-zinc-950 border border-orange-500/20 rounded-3xl space-y-3.5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-orange-500/5 rounded-full blur-xl" />
            
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono text-orange-500 tracking-wider">COGNITIVE SPRINT OF THE DAY</span>
              <span className="text-[10px] font-mono text-orange-400 font-bold">+{DAILY_CHALLENGE.xpReward} XP</span>
            </div>

            <h5 className="text-xs font-sans font-bold text-white">{DAILY_CHALLENGE.title}</h5>
            <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">{DAILY_CHALLENGE.description}</p>

            <button
              id="submit_challenge_btn"
              onClick={() => {
                onAddXP(DAILY_CHALLENGE.xpReward);
                onAddCoins(DAILY_CHALLENGE.coinsReward);
                showToast(`Challenge Submitted! +${DAILY_CHALLENGE.xpReward} XP, +${DAILY_CHALLENGE.coinsReward} Coins`, 'success');
              }}
              className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-black font-sans font-bold text-[10px] rounded-xl transition-all cursor-pointer text-center"
            >
              DEPLOY SOLUTION
            </button>
          </div>

          {/* LEADERBOARD TABLE */}
          <div className="bg-[#161616]/85 border border-white/5 rounded-3xl p-5 space-y-4">
            <h4 className="text-xs font-mono tracking-wider text-zinc-400 uppercase flex items-center gap-1.5 border-b border-white/5 pb-3">
              <Trophy className="w-4 h-4 text-orange-500" /> ACADEMIC RANKS BOARD
            </h4>

            <div className="space-y-3">
              {leaderboard.map((user) => {
                const isUser = user.name === 'Keval Mistry';
                return (
                  <div
                    key={user.rank}
                    className={`flex items-center justify-between p-2 rounded-xl transition-all border ${
                      isUser 
                        ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' 
                        : 'bg-black/30 border-transparent text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-zinc-500 w-4">{user.rank}</span>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full border border-zinc-800"
                      />
                      <div>
                        <h5 className="text-xs font-sans font-bold">{user.name}</h5>
                        <p className="text-[9px] font-mono text-zinc-500">{user.badge}</p>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs">
                      <span className="font-bold text-white">{user.xp}</span> <span className="text-[9px] text-zinc-500">XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
