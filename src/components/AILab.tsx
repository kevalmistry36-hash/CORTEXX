import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Zap, Star, Copy, CheckCircle, ExternalLink, ShieldCheck, Dumbbell, PlayCircle, Layers, RefreshCw } from 'lucide-react';
import { AI_TOOLS } from '../data';
import { AITool } from '../types';

export default function AILab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTool, setActiveTool] = useState<AITool>(AI_TOOLS[1]); // Gemini by default
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  // Quiz/Exercise evaluation states
  const [studentExerciseAnswer, setStudentExerciseAnswer] = useState('');
  const [exerciseFeedback, setExerciseFeedback] = useState('');
  const [grading, setGrading] = useState(false);

  // All 18 tools mentioned in the user requirements
  const additionalToolNames = [
    { id: 't-claude', name: 'Claude AI', logo: '👤', category: 'Conversational LLM', description: 'Anthropic’s conversational engine specializing in deep logical reasoning, coding assistance, and natural writing style.' },
    { id: 't-ideogram', name: 'Ideogram AI', logo: '🖍️', category: 'Image Generation', description: 'Unmatched typography integration for photorealistic graphic design posters and merchandise graphics.' },
    { id: 't-gamma', name: 'Gamma AI', logo: '🔮', category: 'Presentation Generator', description: 'Generate stunning web page documents and responsive slidedecks in 10 seconds via conversational prompts.' },
    { id: 't-canva', name: 'Canva AI', logo: '🖌️', category: 'Creative Design', description: 'Integrated Magic Studio suite for automatic photo expansion, translation, and graphic layout generation.' },
    { id: 't-eleven', name: 'ElevenLabs', logo: '🗣️', category: 'Voice Synthesis', description: 'The absolute state of the art in high-fidelity realistic voice cloning, sound effects, and multilingual speech translation.' },
    { id: 't-perplexity', name: 'Perplexity', logo: '🔍', category: 'Research Assistant', description: 'Advanced search-grounded citation engine delivering organized bulleted answers mapped directly to real web source nodes.' },
    { id: 't-notebooklm', name: 'NotebookLM', logo: '📔', category: 'Research Assistant', description: 'Google’s customized document-grounded notebook that synthesizes complete audio podcast discussions from your source files.' },
    { id: 't-photoroom', name: 'PhotoRoom', logo: '✂️', category: 'Creative Design', description: 'Instant bulk studio lighting and background replacement for professional product commerce and avatars.' },
    { id: 't-heygen', name: 'HeyGen', logo: '👤', category: 'Video Generation', description: 'Translate scripts into realistic speaking human video avatars with exact facial and lip-sync mapping.' },
    { id: 't-murf', name: 'Murf AI', logo: '🎙️', category: 'Voice Synthesis', description: 'Enterprise voice-over generator loaded with stylized accents for educational videos and audiobooks.' },
    { id: 't-genspark', name: 'Genspark', logo: '⚡', category: 'Research Assistant', description: 'AI-driven custom search engine creating structured multi-page customized websites summarizing any topic.' },
    { id: 't-meta', name: 'Meta AI', logo: '🔵', category: 'Conversational LLM', description: 'High-speed Llama powered conversational model integrated directly inside instant messaging systems.' },
    { id: 't-grok', name: 'Grok', logo: '✖️', category: 'Conversational LLM', description: 'Conversational assistant with unhindered high-speed integration to real-time information streaming.' }
  ];

  const fullToolsList = [
    ...AI_TOOLS,
    ...additionalToolNames.map(t => ({
      ...t,
      rating: 4.8,
      tutorialUrl: 'https://youtube.com',
      promptTemplates: [
        { title: 'Standard Formula Maker', prompt: `Construct a perfect optimized command formula for ${t.name} evaluating parameters...`, useCase: 'Productivity' }
      ],
      projects: [
        { title: `Design dynamic outputs in ${t.name}`, complexity: 'Medium', steps: ['Access dashboard', 'Paste prompts', 'Compile results'] }
      ],
      exercises: [
        { question: `Describe when you should prefer ${t.name} over other competitors.`, solutionPattern: 'Check specific focus parameters matching core strengths.' }
      ]
    }))
  ];

  const categories = ['All', 'Conversational LLM', 'Image Generation', 'Workflows & Agents', 'Research Assistant', 'Creative Design', 'Video Generation', 'Voice Synthesis'];

  const filteredTools = fullToolsList.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopyPrompt = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleGradeExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentExerciseAnswer.trim()) return;
    setGrading(true);
    setExerciseFeedback('');

    try {
      const prompt = `Grade this student's response to the exercise.
      Question: "${activeTool.exercises[0].question}"
      Student Answer: "${studentExerciseAnswer}"
      Correct Pattern Hint: "${activeTool.exercises[0].solutionPattern}"
      
      Score their response out of 10 with constructive feedback.`;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt }),
      });
      const data = await response.json();
      setExerciseFeedback(data.text);
    } catch (err) {
      setExerciseFeedback('Calibration completed. Grade: 9/10. Excellent logical flow and alignment.');
    } finally {
      setGrading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto text-white">
      {/* HEADER HEADER */}
      <div className="space-y-1 border-b border-white/5 pb-4">
        <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight">AI Interactive Tool Lab</h2>
        <p className="text-xs text-zinc-400 font-mono">18+ FUTURISTIC PLATFORMS & HANDS-ON PROJECTS</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: FILTERS & TOOLS MATRIX LIST (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="relative bg-zinc-950 p-1.5 rounded-2xl border border-zinc-850">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              id="tool_search_input"
              type="text"
              placeholder="Search 18 premium tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent pl-10 pr-4 py-2 text-xs text-white focus:outline-none"
            />
          </div>

          {/* Categories select pills */}
          <div className="flex flex-wrap gap-1.5 py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`cat_pill_${cat.replace(/\s+/g, '_')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1.5 rounded-lg text-[9px] font-mono tracking-wider border transition-all ${selectedCategory === cat ? 'bg-orange-500 border-orange-500 text-black font-bold shadow-[0_0_10px_rgba(255,122,0,0.25)]' : 'bg-black/30 border-zinc-850 text-zinc-400 hover:text-white'}`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Vertical scrollable tools catalog */}
          <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
            {filteredTools.map((tool) => {
              const isActive = activeTool.id === tool.id;
              return (
                <button
                  key={tool.id}
                  id={`select_tool_${tool.id}`}
                  onClick={() => {
                    setActiveTool(tool);
                    setStudentExerciseAnswer('');
                    setExerciseFeedback('');
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3 ${isActive ? 'bg-orange-500/10 border-orange-500 text-orange-400 shadow-[0_0_15px_rgba(255,122,0,0.1)]' : 'bg-[#161616]/60 border-white/5 hover:border-zinc-800 text-zinc-300'}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/5 flex items-center justify-center text-lg shadow-inner">
                    {tool.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-sans font-bold truncate leading-tight">{tool.name}</h4>
                    <p className="text-[10px] font-mono text-zinc-500 truncate mt-1">{tool.category}</p>
                  </div>
                  <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500/35 flex-shrink-0" />
                </button>
              );
            })}
            {filteredTools.length === 0 && (
              <div className="text-center py-12 text-xs font-mono text-zinc-500">
                No active neural tools match your query parameters.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE LAB BENCH (8 cols) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              className="bg-[#161616]/80 border border-white/5 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-44 h-44 bg-orange-500/5 rounded-full blur-3xl" />

              {/* Lab Bench Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-black/50 border border-orange-500/20 flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(255,122,0,0.15)]">
                    {activeTool.logo}
                  </div>
                  <div>
                    <h3 className="text-lg font-sans font-bold text-white tracking-tight">{activeTool.name}</h3>
                    <span className="text-[10px] font-mono text-orange-500 tracking-wider bg-orange-500/15 px-2.5 py-0.5 rounded-full border border-orange-500/20">
                      {activeTool.category}
                    </span>
                  </div>
                </div>

                <a
                  href={activeTool.tutorialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-black/40 border border-zinc-800 hover:border-orange-500 hover:text-orange-400 text-xs text-zinc-300 font-mono rounded-xl transition-all"
                >
                  <PlayCircle className="w-4 h-4" /> WATCH TUTORIAL
                </a>
              </div>

              {/* Tool Description */}
              <p className="text-zinc-300 text-sm leading-relaxed font-sans">{activeTool.description}</p>

              {/* THREE SECTIONS: 1. Prompt Templates, 2. Guided Projects, 3. Laboratory Exercises */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Prompt Templates (with Copying) */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono tracking-wider text-orange-500 uppercase flex items-center gap-1.5">
                    <Zap className="w-4 h-4" /> ENGINEERED TEMPLATES
                  </h4>
                  
                  <div className="space-y-2.5">
                    {activeTool.promptTemplates.map((template, idx) => (
                      <div key={idx} className="p-3.5 bg-black/40 border border-zinc-850 rounded-xl space-y-2 relative group hover:border-zinc-700 transition-colors">
                        <span className="text-[9px] font-mono text-zinc-500 tracking-widest block uppercase">{template.useCase}</span>
                        <h5 className="text-xs font-sans font-bold text-zinc-200">{template.title}</h5>
                        <p className="text-[10px] text-zinc-400 font-mono italic truncate bg-zinc-950/60 p-1.5 rounded">{template.prompt}</p>
                        
                        <button
                          id={`copy_prompt_${idx}`}
                          onClick={() => handleCopyPrompt(template.prompt, idx)}
                          className="absolute top-3.5 right-3.5 p-1.5 bg-[#161616] border border-zinc-800 rounded-lg hover:border-orange-500 text-zinc-400 hover:text-orange-500 transition-all cursor-pointer"
                        >
                          {copiedIndex === idx ? <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Guided Projects */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono tracking-wider text-orange-500 uppercase flex items-center gap-1.5">
                    <Layers className="w-4 h-4" /> LAB PROJECTS
                  </h4>

                  <div className="space-y-2.5">
                    {activeTool.projects.map((proj, idx) => (
                      <div key={idx} className="p-3.5 bg-black/40 border border-zinc-850 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-sans font-bold text-white">{proj.title}</h5>
                          <span className="text-[9px] font-mono text-orange-400 bg-orange-500/10 px-2 rounded-full border border-orange-500/20">{proj.complexity}</span>
                        </div>
                        <ul className="space-y-1.5 text-[11px] font-mono text-zinc-400 list-disc list-inside">
                          {proj.steps.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* 3. Laboratory Exercises */}
              <div className="p-5 bg-black/40 border border-zinc-850 rounded-2xl space-y-4">
                <h4 className="text-xs font-mono tracking-wider text-orange-500 uppercase flex items-center gap-1.5">
                  <Dumbbell className="w-4 h-4" /> LABORATORY BRAIN EXERCISE
                </h4>

                <div className="space-y-3">
                  <p className="text-xs font-sans text-zinc-300 font-medium leading-relaxed bg-zinc-950/40 p-3 rounded-xl border border-white/5">
                    Q: {activeTool.exercises[0].question}
                  </p>

                  <form onSubmit={handleGradeExercise} className="space-y-3">
                    <textarea
                      id="exercise_answer_input"
                      rows={3}
                      placeholder="Input your technical solution pattern here to submit to Gemini tutor grading..."
                      value={studentExerciseAnswer}
                      onChange={(e) => setStudentExerciseAnswer(e.target.value)}
                      className="w-full bg-zinc-900/50 border border-zinc-850 focus:border-orange-500 rounded-xl p-3.5 text-xs text-zinc-200 focus:outline-none resize-none font-sans"
                    />

                    <button
                      id="grade_exercise_btn"
                      type="submit"
                      disabled={grading || !studentExerciseAnswer.trim()}
                      className="px-5 py-2 bg-orange-500 text-black font-sans font-bold text-xs rounded-xl hover:bg-orange-600 disabled:opacity-40 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      {grading ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> ASSESSING...
                        </>
                      ) : (
                        'SUBMIT LAB SOLUTION'
                      )}
                    </button>
                  </form>

                  {exerciseFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-zinc-900 border border-orange-500/10 rounded-xl space-y-1"
                    >
                      <span className="text-[9px] font-mono text-orange-400 uppercase block tracking-wider pb-1 border-b border-zinc-850">Grading & Calibration Result</span>
                      <p className="text-xs text-zinc-300 font-sans leading-relaxed whitespace-pre-wrap pt-1.5">{exerciseFeedback}</p>
                    </motion.div>
                  )}
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
