import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Volume2, Maximize, FileText, BrainCircuit, MessageSquare, Star, BookOpen, ChevronRight, HelpCircle, ArrowLeft, PenTool, CheckCircle, RefreshCw } from 'lucide-react';
import { showToast } from '../lib/toast';
import { Course, Lesson } from '../types';

interface Props {
  course: Course;
  onBack: () => void;
  onAddXP: (xp: number) => void;
}

export default function CourseViewer({ course, onBack, onAddXP }: Props) {
  const [activeLesson, setActiveLesson] = useState<Lesson>(course.lessons[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(120); // standard seconds
  const [activeTab, setActiveTab] = useState<'summary' | 'quiz' | 'flashcards' | 'notes'>('summary');
  
  // Custom notes state
  const [notesText, setNotesText] = useState('');
  const [savedNotes, setSavedNotes] = useState<Record<string, string>>({});

  // AI-generated states
  const [aiSummary, setAiSummary] = useState(activeLesson.summary || '');
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [aiQuiz, setAiQuiz] = useState<any[]>([]);
  const [generatingQuiz, setGeneratingQuiz] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Flashcards state
  const [flashcards, setFlashcards] = useState<{ front: string; back: string }[]>([]);
  const [generatingCards, setGeneratingCards] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Load persisted notes
  useEffect(() => {
    setNotesText(savedNotes[activeLesson.id] || '');
    setAiSummary(activeLesson.summary || '');
    setAiQuiz([]);
    setFlashcards([]);
    setQuizFinished(false);
    setCardFlipped(false);
    setCurrentQuizIndex(0);
    setQuizScore(0);
  }, [activeLesson]);

  // Video progress simulator
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            onAddXP(50); // reward on completing video
            return duration;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  const handleSaveNotes = () => {
    setSavedNotes((prev) => ({ ...prev, [activeLesson.id]: notesText }));
    showToast('Notes synchronized with browser cache.', 'success');
  };

  const triggerAISummary = async () => {
    setGeneratingSummary(true);
    try {
      const response = await fetch('/api/explain-topic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: `Lesson: ${activeLesson.title}`,
          context: `In Course: ${course.title}. Detail key concepts and a neat markdown list of actionable items.`
        })
      });
      const data = await response.json();
      setAiSummary(data.markdown);
    } catch (err) {
      setAiSummary('Error synthesizing summary. Check internet or API credentials.');
    } finally {
      setGeneratingSummary(false);
    }
  };

  const triggerAIQuiz = async () => {
    setGeneratingQuiz(true);
    setAiQuiz([]);
    setQuizFinished(false);
    setQuizScore(0);
    setCurrentQuizIndex(0);
    setSelectedQuizAnswer(null);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: activeLesson.title })
      });
      const data = await response.json();
      setAiQuiz(data);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingQuiz(false);
    }
  };

  const triggerAIFlashcards = async () => {
    setGeneratingCards(true);
    setFlashcards([]);
    setCardFlipped(false);
    setActiveCardIndex(0);

    try {
      const response = await fetch('/api/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: activeLesson.title })
      });
      const data = await response.json();
      setFlashcards(data);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingCards(false);
    }
  };

  const handleSelectQuizOption = (index: number) => {
    if (selectedQuizAnswer !== null) return; // prevent dual answering
    setSelectedQuizAnswer(index);
    const correctIndex = aiQuiz[currentQuizIndex].answerIndex;
    if (index === correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    setSelectedQuizAnswer(null);
    if (currentQuizIndex < aiQuiz.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      setQuizFinished(true);
      onAddXP(quizScore * 30); // reward quiz completion
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto text-white">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <button
            id="back_to_courses"
            onClick={onBack}
            className="p-2.5 bg-[#161616] border border-zinc-800 hover:border-orange-500 rounded-xl hover:text-orange-500 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] font-mono tracking-widest text-orange-500 bg-orange-500/10 px-3 py-0.5 rounded-full uppercase">
              {course.category}
            </span>
            <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight mt-1">{course.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="bg-[#161616] px-3 py-1.5 rounded-lg border border-white/5">Instructor: {course.instructor}</span>
          <span className="bg-orange-500/10 text-orange-400 px-3 py-1.5 rounded-lg border border-orange-500/20">{course.level}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: CLASSROOM & STUDY CENTER */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SIMULATED PLAYER */}
          <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl group">
            {/* Top Info Overlay */}
            <div className="absolute top-4 left-4 z-10 bg-black/60 px-3 py-1.5 rounded-full border border-white/5 text-[10px] font-mono tracking-wider backdrop-blur-md">
              ACTIVE NODE: {activeLesson.title}
            </div>

            {/* Video Canvas Backdrop (Visual equalizer representation) */}
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/40">
              <div className="flex items-end gap-1 h-32 w-48">
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={isPlaying ? { height: [20, 100 - i * 4, 30, 80] } : { height: 10 }}
                    transition={{ repeat: Infinity, duration: 1.2 + i * 0.1, ease: 'easeInOut' }}
                    className="flex-1 bg-orange-500 rounded-full opacity-60"
                  />
                ))}
              </div>
            </div>

            {/* Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6 space-y-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* Progress Slider */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono text-zinc-400">{formatTime(currentTime)}</span>
                <div 
                  className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden cursor-pointer relative"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    setCurrentTime(Math.floor(percent * duration));
                  }}
                >
                  <div 
                    className="h-full bg-orange-500" 
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-zinc-400">{formatTime(duration)}</span>
              </div>

              {/* Bottom Row controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    id="toggle_playback"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2.5 bg-orange-500 text-black rounded-xl hover:scale-110 active:scale-95 transition-transform"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
                  </button>
                  <button
                    id="reset_playback"
                    onClick={() => setCurrentTime(0)}
                    className="p-2 text-zinc-400 hover:text-white transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <Volume2 className="w-4 h-4 text-zinc-400" />
                </div>

                <div className="flex items-center gap-2 text-xs font-mono">
                  {/* Playback speed trigger */}
                  <button
                    id="speed_btn"
                    onClick={() => setPlaybackSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))}
                    className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-3 py-1 rounded-lg"
                  >
                    {playbackSpeed}x
                  </button>
                  <Maximize className="w-4 h-4 text-zinc-400 cursor-pointer hover:text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* DYNAMIC LEARNING UTILITY BUTTONS */}
          <div className="grid grid-cols-4 bg-zinc-950 p-1.5 rounded-2xl border border-zinc-800 text-xs font-mono">
            <button
              id="notes_tab_summary"
              onClick={() => setActiveTab('summary')}
              className={`py-3 rounded-xl flex flex-col items-center gap-1.5 transition-colors ${activeTab === 'summary' ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'text-zinc-500 hover:text-zinc-300 border border-transparent'}`}
            >
              <FileText className="w-4 h-4" />
              <span>AI SUMMARY</span>
            </button>
            <button
              id="notes_tab_quiz"
              onClick={() => {
                setActiveTab('quiz');
                if (aiQuiz.length === 0) triggerAIQuiz();
              }}
              className={`py-3 rounded-xl flex flex-col items-center gap-1.5 transition-colors ${activeTab === 'quiz' ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'text-zinc-500 hover:text-zinc-300 border border-transparent'}`}
            >
              <BrainCircuit className="w-4 h-4" />
              <span>AI QUIZ</span>
            </button>
            <button
              id="notes_tab_flashcards"
              onClick={() => {
                setActiveTab('flashcards');
                if (flashcards.length === 0) triggerAIFlashcards();
              }}
              className={`py-3 rounded-xl flex flex-col items-center gap-1.5 transition-colors ${activeTab === 'flashcards' ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'text-zinc-500 hover:text-zinc-300 border border-transparent'}`}
            >
              <BookOpen className="w-4 h-4" />
              <span>FLASHCARDS</span>
            </button>
            <button
              id="notes_tab_scratchpad"
              onClick={() => setActiveTab('notes')}
              className={`py-3 rounded-xl flex flex-col items-center gap-1.5 transition-colors ${activeTab === 'notes' ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' : 'text-zinc-500 hover:text-zinc-300 border border-transparent'}`}
            >
              <PenTool className="w-4 h-4" />
              <span>SCRATCHPAD</span>
            </button>
          </div>

          {/* ACTIVE LEARNING CARD CONTAINER */}
          <div className="bg-[#161616]/70 border border-white/5 rounded-3xl p-6 min-h-[220px]">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: AI COGNITIVE SUMMARY */}
              {activeTab === 'summary' && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-md font-sans font-bold flex items-center gap-1.5 text-orange-500">
                      <Star className="w-4 h-4" /> LESSON EXPLAINER & SYNOPSIS
                    </h3>
                    <button
                      id="recompile_summary"
                      onClick={triggerAISummary}
                      disabled={generatingSummary}
                      className="text-xs font-mono bg-zinc-900 border border-zinc-800 hover:border-orange-500 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-zinc-300"
                    >
                      {generatingSummary ? (
                        <>
                          <RefreshCw className="w-3 h-3 animate-spin" /> SYNTHESIZING...
                        </>
                      ) : (
                        'RECOMPILE WITH GEMINI'
                      )}
                    </button>
                  </div>

                  <div className="text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed font-sans max-h-72 overflow-y-auto">
                    {aiSummary}
                  </div>
                </motion.div>
              )}

              {/* TAB 2: AI INTERACTIVE QUIZ */}
              {activeTab === 'quiz' && (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="text-md font-sans font-bold text-orange-500 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4" /> COGNITIVE EVALUATION
                    </h3>
                    <span className="text-xs font-mono text-zinc-400">
                      {aiQuiz.length > 0 && !quizFinished ? `QUESTION ${currentQuizIndex + 1} / ${aiQuiz.length}` : 'COMPILATION COMPLETE'}
                    </span>
                  </div>

                  {generatingQuiz ? (
                    <div className="flex flex-col items-center justify-center py-12 space-y-3">
                      <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
                      <p className="text-xs font-mono text-orange-400">GENERATING REAL-TIME COMPILER QUIZ SCHEMA...</p>
                    </div>
                  ) : aiQuiz.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <p className="text-xs font-mono text-zinc-500">No active evaluations configured for this node.</p>
                      <button
                        id="generate_eval_quiz"
                        onClick={triggerAIQuiz}
                        className="px-5 py-2.5 bg-orange-500 text-black font-sans font-bold text-xs rounded-xl hover:bg-orange-600 transition-colors"
                      >
                        GENERATE AI EVALUATION
                      </button>
                    </div>
                  ) : quizFinished ? (
                    <div className="text-center py-8 space-y-4">
                      <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                      <h4 className="text-lg font-sans font-bold">EVALUATION COMPLETED!</h4>
                      <p className="text-xs font-mono text-zinc-400">
                        Synthesized Correctly: <span className="text-orange-500 font-bold">{quizScore} / {aiQuiz.length}</span> (XP Reward: +{quizScore * 30} XP)
                      </p>
                      <button
                        id="retry_evaluation"
                        onClick={triggerAIQuiz}
                        className="px-5 py-2 bg-zinc-900 border border-zinc-800 hover:border-orange-500 rounded-xl text-xs font-mono text-zinc-300"
                      >
                        RESTART EVALUATION
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm font-sans font-medium text-zinc-100">{aiQuiz[currentQuizIndex].question}</p>
                      
                      <div className="grid grid-cols-1 gap-2.5">
                        {aiQuiz[currentQuizIndex].options.map((option: string, oIdx: number) => {
                          const isSelected = selectedQuizAnswer === oIdx;
                          const isCorrect = oIdx === aiQuiz[currentQuizIndex].answerIndex;
                          const hasAnswered = selectedQuizAnswer !== null;

                          return (
                            <button
                              key={oIdx}
                              id={`quiz_option_${oIdx}`}
                              onClick={() => handleSelectQuizOption(oIdx)}
                              disabled={hasAnswered}
                              className={`w-full text-left p-3.5 rounded-xl text-xs font-sans transition-all border ${
                                hasAnswered
                                  ? isCorrect
                                    ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-400'
                                    : isSelected
                                    ? 'bg-rose-500/15 border-rose-500/60 text-rose-400'
                                    : 'bg-zinc-900/40 border-zinc-850 text-zinc-500'
                                  : 'bg-black/40 border-zinc-800 hover:border-orange-500 text-zinc-300'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      {selectedQuizAnswer !== null && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 bg-black/40 border border-orange-500/10 rounded-xl space-y-1"
                        >
                          <span className="text-[10px] font-mono text-orange-400 tracking-wider block uppercase">EXPERT EXPLANATION MATRIX</span>
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans">{aiQuiz[currentQuizIndex].explanation}</p>
                          <button
                            id="next_quiz_q"
                            onClick={handleNextQuizQuestion}
                            className="mt-2.5 px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-black text-[10px] font-sans font-bold rounded-lg flex items-center gap-1 ml-auto"
                          >
                            CONTINUE <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 3: AI FLIPPABLE FLASHCARDS */}
              {activeTab === 'flashcards' && (
                <motion.div
                  key="flashcards"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="text-md font-sans font-bold text-orange-500">
                      STUDY FLASHCARDS
                    </h3>
                    <span className="text-xs font-mono text-zinc-400">
                      {flashcards.length > 0 ? `${activeCardIndex + 1} / ${flashcards.length}` : '0 / 0'}
                    </span>
                  </div>

                  {generatingCards ? (
                    <div className="flex flex-col items-center justify-center py-12 space-y-3">
                      <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
                      <p className="text-xs font-mono text-orange-400">GENERATING COGNITIVE FLIP SHEETS...</p>
                    </div>
                  ) : flashcards.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <p className="text-xs font-mono text-zinc-500">No flashcards compiled for this node.</p>
                      <button
                        id="generate_flashcards_btn"
                        onClick={triggerAIFlashcards}
                        className="px-5 py-2.5 bg-orange-500 text-black font-sans font-bold text-xs rounded-xl hover:bg-orange-600 transition-colors"
                      >
                        COMPILE COGNITIVE FLIP SHEETS
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* FLIP CARD WRAPPER */}
                      <div 
                        onClick={() => setCardFlipped(!cardFlipped)}
                        className="h-44 w-full [perspective:1000px] cursor-pointer"
                      >
                        <motion.div 
                          animate={{ rotateY: cardFlipped ? 180 : 0 }}
                          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                          className="relative w-full h-full [transform-style:preserve-3d]"
                        >
                          {/* FRONT */}
                          <div className="absolute inset-0 bg-[#0F0F0F] border border-orange-500/20 rounded-2xl p-6 flex flex-col justify-between [backface-visibility:hidden] shadow-lg">
                            <span className="text-[9px] font-mono text-orange-400 tracking-widest block uppercase">Query Side</span>
                            <p className="text-center text-sm font-sans font-bold text-zinc-100 my-auto">{flashcards[activeCardIndex].front}</p>
                            <span className="text-[9px] font-mono text-zinc-500 text-right uppercase">Click sheet to reveal answer</span>
                          </div>

                          {/* BACK */}
                          <div 
                            className="absolute inset-0 bg-orange-500 text-black border border-orange-400 rounded-2xl p-6 flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)] shadow-lg"
                          >
                            <span className="text-[9px] font-mono text-black/70 tracking-widest block uppercase">Knowledge Payload</span>
                            <p className="text-center text-xs font-sans font-medium text-black my-auto leading-relaxed">{flashcards[activeCardIndex].back}</p>
                            <span className="text-[9px] font-mono text-black/60 text-right uppercase">Click sheet to rotate back</span>
                          </div>
                        </motion.div>
                      </div>

                      <div className="flex items-center justify-between">
                        <button
                          id="prev_flashcard"
                          onClick={() => {
                            setCardFlipped(false);
                            setActiveCardIndex((prev) => (prev > 0 ? prev - 1 : flashcards.length - 1));
                          }}
                          className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-mono rounded-xl cursor-pointer"
                        >
                          PREVIOUS SHEET
                        </button>
                        <button
                          id="next_flashcard"
                          onClick={() => {
                            setCardFlipped(false);
                            setActiveCardIndex((prev) => (prev < flashcards.length - 1 ? prev + 1 : 0));
                          }}
                          className="px-4 py-2 bg-orange-500 text-black hover:bg-orange-600 text-xs font-sans font-bold rounded-xl cursor-pointer"
                        >
                          NEXT SHEET
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 4: SCRATCHPAD */}
              {activeTab === 'notes' && (
                <motion.div
                  key="notes"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <h3 className="text-md font-sans font-bold text-orange-500 flex items-center gap-1.5">
                    <PenTool className="w-4 h-4" /> SECURE SCRATCHPAD NOTES
                  </h3>
                  
                  <textarea
                    id="scratchpad_input"
                    rows={6}
                    value={notesText}
                    onChange={(e) => setNotesText(e.target.value)}
                    placeholder="Capture key insights, parameters, codes from this lesson..."
                    className="w-full bg-black/40 border border-zinc-850 focus:border-orange-500 rounded-2xl p-4 text-xs focus:outline-none text-zinc-200 resize-none font-mono"
                  />

                  <button
                    id="save_scratchpad_notes"
                    onClick={handleSaveNotes}
                    className="px-5 py-2.5 bg-orange-500 text-black font-sans font-bold text-xs rounded-xl hover:bg-orange-600 transition-colors ml-auto block"
                  >
                    SYNCHRONIZE NOTES
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT COLUMN: LESSONS ROADMAP PLAYLIST */}
        <div className="space-y-4">
          <h3 className="text-sm font-mono tracking-wider text-zinc-400 uppercase">Lesson Roadmap Nodes</h3>
          
          <div className="space-y-2.5">
            {course.lessons.map((lesson: Lesson, index: number) => {
              const isActive = activeLesson.id === lesson.id;
              return (
                <button
                  key={lesson.id}
                  id={`select_lesson_${lesson.id}`}
                  onClick={() => setActiveLesson(lesson)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-orange-500/10 border-orange-500 text-orange-400 shadow-[0_0_15px_rgba(255,122,0,0.1)]'
                      : 'bg-[#161616]/75 border-white/5 hover:border-zinc-700 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-orange-500">0{index + 1}</span>
                    <div>
                      <h4 className="text-xs font-sans font-bold leading-tight">{lesson.title}</h4>
                      <p className="text-[10px] font-mono text-zinc-500 mt-1">{lesson.duration} Mins</p>
                    </div>
                  </div>
                  {isActive ? (
                    <Play className="w-3.5 h-3.5 text-orange-400 fill-orange-400/20" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 bg-zinc-950/80 border border-zinc-850 rounded-2xl space-y-2.5 text-xs text-zinc-400">
            <span className="text-[9px] font-mono text-orange-500 tracking-widest block uppercase">Student Milestone</span>
            <p>Complete this learning roadmap to unlock the verified NFT Certificate badge for LinkedIn portfolios.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
