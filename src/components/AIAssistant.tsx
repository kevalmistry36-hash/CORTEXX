import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Bot, X, Sparkles, Volume2, VolumeX, Mic, Code, Briefcase, Award, Zap, HelpCircle } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'generators' | 'interview'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Greetings! I am CORTEXX AI, your real-time intelligence tutor. I can design prompts, generate automation schematics, review code, or guide your learning path. What are we building today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  
  // Custom generator states
  const [selectedGenerator, setSelectedGenerator] = useState<'prompt' | 'resume' | 'business'>('prompt');
  const [genSubject, setGenSubject] = useState('');
  const [genOutput, setGenOutput] = useState('');
  
  // Mock Interview states
  const [interviewRole, setInterviewRole] = useState('AI Automation Developer');
  const [interviewQIndex, setInterviewQIndex] = useState(0);
  const [interviewAnswer, setInterviewAnswer] = useState('');
  const [interviewFeedback, setInterviewFeedback] = useState('');

  const chatBottomRef = useRef<HTMLDivElement>(null);

  const interviewQuestions = [
    'How do you handle API payload errors or rate-limits when calling Gemini inside an n8n webhook loop?',
    'Explain the role of temperature in a model configured for zero-shot text extraction.',
    'Describe how you would design an automated system to batch-analyze customer reviews.'
  ];

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Voice playback using Web Speech Synthesis
  const speakText = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.slice(0, 200)); // limit length for sanity
    utterance.rate = 1.05;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isGenerating) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsGenerating(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text }),
      });
      const data = await response.json();
      
      const replyText = data.text || 'Could not communicate with the Cortexx Cognitive Engine. Please verify your connection.';
      const assistMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages((prev) => [...prev, assistMsg]);
      speakText(replyText);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'system',
        text: 'Connection Error. Powered down into local fallback loop.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  // Run specialized AI generator
  const handleGenerate = async () => {
    if (!genSubject.trim()) return;
    setGenOutput('Compiling custom cognitive instruction matrix...');
    try {
      let promptText = '';
      if (selectedGenerator === 'prompt') {
        promptText = `Write an optimized high-fidelity prompt for: "${genSubject}". Format it beautifully with sections: Role, Context, Output format, and negative guidelines.`;
      } else if (selectedGenerator === 'resume') {
        promptText = `Draft an advanced resume resume description section for an AI engineer showing mastery over: "${genSubject}". Make it look extremely premium, professional, and full of metrics.`;
      } else {
        promptText = `Provide a premium startup/business consultation outline for a service that focuses on: "${genSubject}". Detail customer targeting, average ticket price, and required AI tools stack.`;
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: promptText,
          systemInstruction: 'You are an elite, highly-paid Silicon Valley AI advisor and prompt engineer. Deliver crisp, professional, bulletproof instruction drafts.'
        }),
      });
      const data = await response.json();
      setGenOutput(data.text);
    } catch (err) {
      setGenOutput('Error connecting to the AI generator. Please verify your server setup.');
    }
  };

  // Run mock interview grader
  const handleGradeInterviewAnswer = async () => {
    if (!interviewAnswer.trim()) return;
    setInterviewFeedback('Analyzing responses against Stanford grading benchmarks...');
    try {
      const evaluationPrompt = `As a senior technical interviewer grading an AI developer role.
      Question: "${interviewQuestions[interviewQIndex]}"
      Candidate Answer: "${interviewAnswer}"
      
      Provide structural feedback, a letter grade (A-F), and the correct conceptual response they should have highlighted.`;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: evaluationPrompt,
          systemInstruction: 'You are a Principal Software Engineer at Google, testing candidates for an elite AI Core R&D team. Be encouraging but highly critical and professional.'
        }),
      });
      const data = await response.json();
      setInterviewFeedback(data.text);
    } catch (err) {
      setInterviewFeedback('Grade extraction failed. Fallback offline.');
    }
  };

  return (
    <>
      {/* FLOATING SPARK ORB BUTTON */}
      <motion.button
        id="floating_ai_orb"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-gradient-to-tr from-orange-500 to-orange-600 flex items-center justify-center shadow-[0_0_25px_rgba(255,122,0,0.6)] cursor-pointer border border-white/20"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-white/20 scale-105 pointer-events-none"
        />
        <Bot className="w-8 h-8 text-black" />
      </motion.button>

      {/* FLOATING COGNITIVE PANEL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai_assistant_panel"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[420px] max-w-[calc(100vw-32px)] h-[580px] bg-[#161616]/95 border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl"
          >
            {/* PANEL HEADER */}
            <div className="p-4 bg-gradient-to-r from-orange-500/10 to-transparent border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(255,122,0,0.4)]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-sans font-bold tracking-tight text-white flex items-center gap-1.5">
                    CORTEXX CORE ENGINE <span className="text-[9px] font-mono bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded">v3.5</span>
                  </h3>
                  <p className="text-[10px] text-zinc-400 font-mono">NEURAL CONVERSATION ACTIVE</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Voice Synthesis Toggle */}
                <button
                  id="voice_synth_toggle"
                  onClick={() => {
                    setVoiceEnabled(!voiceEnabled);
                    if (!voiceEnabled && window.speechSynthesis) {
                      speakText('Voice output activated.');
                    }
                  }}
                  className={`p-2 rounded-lg border transition-all ${voiceEnabled ? 'bg-orange-500/20 border-orange-500/40 text-orange-400' : 'bg-black/40 border-zinc-800 text-zinc-500'}`}
                  title="Toggle voice replies"
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  id="close_ai_panel"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg bg-black/40 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* TAB SELECTOR */}
            <div className="grid grid-cols-3 bg-black/50 border-b border-white/5 text-xs font-mono">
              <button
                id="tab_ai_chat"
                onClick={() => setActiveTab('chat')}
                className={`py-2.5 border-b-2 transition-colors ${activeTab === 'chat' ? 'border-orange-500 text-orange-400 bg-orange-500/5' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
              >
                LIVE TUTOR
              </button>
              <button
                id="tab_ai_generators"
                onClick={() => setActiveTab('generators')}
                className={`py-2.5 border-b-2 transition-colors ${activeTab === 'generators' ? 'border-orange-500 text-orange-400 bg-orange-500/5' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
              >
                AI CREATORS
              </button>
              <button
                id="tab_ai_interview"
                onClick={() => setActiveTab('interview')}
                className={`py-2.5 border-b-2 transition-colors ${activeTab === 'interview' ? 'border-orange-500 text-orange-400 bg-orange-500/5' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
              >
                INTERVIEWS
              </button>
            </div>

            {/* BODY PANELS */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              
              {/* TAB 1: CONVERSATIONAL TUTOR */}
              {activeTab === 'chat' && (
                <div className="flex flex-col h-full space-y-4 justify-between">
                  <div className="flex-1 space-y-4 overflow-y-auto pr-1">
                    {messages.map((m) => (
                      <div
                        key={m.id}
                        className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                      >
                        <span className="text-[9px] font-mono text-zinc-500 mb-1">{m.timestamp}</span>
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                            m.sender === 'user'
                              ? 'bg-orange-500 text-black font-sans font-medium rounded-tr-none shadow-[0_0_15px_rgba(255,122,0,0.15)]'
                              : m.sender === 'system'
                              ? 'bg-zinc-900 border border-red-500/30 text-red-400 font-mono'
                              : 'bg-zinc-900 text-zinc-200 border border-white/5 rounded-tl-none font-sans'
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    ))}
                    {isGenerating && (
                      <div className="flex items-center gap-2 text-xs font-mono text-orange-400 animate-pulse bg-orange-500/5 p-3 rounded-xl border border-orange-500/10">
                        <Sparkles className="w-4 h-4 animate-spin" /> Thinking... Synthesizing knowledge pathways...
                      </div>
                    )}
                    <div ref={chatBottomRef} />
                  </div>

                  {/* CHAT INPUT FORM */}
                  <form onSubmit={handleSendMessage} className="flex gap-2 bg-black/40 border border-zinc-800 p-1.5 rounded-xl">
                    <input
                      id="ai_chat_input"
                      type="text"
                      placeholder="Ask for summaries, prompt structures..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      className="flex-1 bg-transparent px-3 py-1.5 text-xs focus:outline-none text-white"
                    />
                    <button
                      id="ai_chat_submit"
                      type="submit"
                      disabled={isGenerating || !inputText.trim()}
                      className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-black hover:bg-orange-600 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 2: COGNITIVE CREATORS */}
              {activeTab === 'generators' && (
                <div className="space-y-4">
                  <div className="flex gap-1.5 bg-black/40 p-1 rounded-lg border border-zinc-800">
                    {['prompt', 'resume', 'business'].map((t) => (
                      <button
                        key={t}
                        id={`generator_tab_${t}`}
                        onClick={() => setSelectedGenerator(t as any)}
                        className={`flex-1 py-1.5 rounded-md text-[10px] font-mono tracking-wider transition-colors ${selectedGenerator === t ? 'bg-orange-500 text-black font-bold' : 'text-zinc-400 hover:text-white'}`}
                      >
                        {t.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[9px] font-mono text-zinc-400 uppercase">Input Subject or Target Topic</label>
                    <input
                      id="generator_subject_input"
                      type="text"
                      placeholder={selectedGenerator === 'prompt' ? 'e.g., isometric 3D steampunk core' : selectedGenerator === 'resume' ? 'e.g., Senior n8n Solutions Architect' : 'e.g., Discord leadgen agency'}
                      value={genSubject}
                      onChange={(e) => setGenSubject(e.target.value)}
                      className="w-full bg-black/40 border border-zinc-800 focus:border-orange-500 rounded-xl px-3 py-2 text-xs focus:outline-none text-white"
                    />
                  </div>

                  <button
                    id="trigger_generator_btn"
                    onClick={handleGenerate}
                    className="w-full py-2.5 bg-orange-500 text-black hover:bg-orange-600 font-sans font-bold text-xs rounded-xl shadow-[0_0_15px_rgba(255,122,0,0.2)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Zap className="w-4 h-4" /> COMPILE SPECIFICATIONS
                  </button>

                  {genOutput && (
                    <div className="p-3 bg-black/40 border border-orange-500/10 rounded-xl space-y-2">
                      <span className="text-[9px] font-mono text-orange-400 tracking-wider block border-b border-zinc-800 pb-1.5 uppercase">Output Pipeline Payload</span>
                      <pre className="text-[10px] font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap select-all max-h-48 overflow-y-auto">
                        {genOutput}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: MOCK INTERVIEWS */}
              {activeTab === 'interview' && (
                <div className="space-y-4">
                  <div className="p-3.5 bg-black/40 border border-orange-500/20 rounded-xl space-y-1.5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-12 h-12 bg-orange-500/5 rounded-full blur-xl" />
                    <span className="text-[9px] font-mono text-orange-500 uppercase tracking-widest block">INTERVIEW METRIC MODULE</span>
                    <h4 className="text-xs font-sans font-bold text-white">Target: {interviewRole}</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed italic">
                      "{interviewQuestions[interviewQIndex]}"
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[9px] font-mono text-zinc-400 uppercase">Your Engineering Response</label>
                    <textarea
                      id="interview_answer_input"
                      rows={4}
                      placeholder="Input your technical response..."
                      value={interviewAnswer}
                      onChange={(e) => setInterviewAnswer(e.target.value)}
                      className="w-full bg-black/40 border border-zinc-800 focus:border-orange-500 rounded-xl px-3 py-2 text-xs focus:outline-none text-white resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id="next_interview_q_btn"
                      onClick={() => {
                        setInterviewQIndex((prev) => (prev + 1) % interviewQuestions.length);
                        setInterviewAnswer('');
                        setInterviewFeedback('');
                      }}
                      className="py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl text-xs font-mono cursor-pointer"
                    >
                      NEXT INQUIRY
                    </button>
                    <button
                      id="submit_interview_answer_btn"
                      onClick={handleGradeInterviewAnswer}
                      className="py-2 bg-orange-500 text-black hover:bg-orange-600 rounded-xl text-xs font-sans font-bold flex items-center justify-center gap-1 cursor-pointer shadow-[0_0_15px_rgba(255,122,0,0.15)]"
                    >
                      SUBMIT RESPONSE
                    </button>
                  </div>

                  {interviewFeedback && (
                    <div className="p-3 bg-black/40 border border-orange-500/10 rounded-xl space-y-1.5">
                      <span className="text-[9px] font-mono text-orange-400 uppercase block border-b border-zinc-800 pb-1">Evaluation & Feedback Matrix</span>
                      <pre className="text-[10px] font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap max-h-36 overflow-y-auto">
                        {interviewFeedback}
                      </pre>
                    </div>
                  )}
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
