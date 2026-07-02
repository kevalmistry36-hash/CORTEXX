import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BookOpen, Layers, Users, User, Bot, Sparkles, Trophy, Wallet, Smartphone, Laptop, Zap, Bell, Flame } from 'lucide-react';
import { COURSES, INITIAL_USER_PROFILE, AI_TIPS, STUDENT_PROJECTS } from './data';
import { Course, UserProfile } from './types';
import SplashOnboarding from './components/SplashOnboarding';
import CourseViewer from './components/CourseViewer';
import AIAssistant from './components/AIAssistant';
import AILab from './components/AILab';
import ProjectHub from './components/ProjectHub';
import Community from './components/Community';
import ProfileAdmin from './components/ProfileAdmin';

export default function App() {
  const [userName, setUserName] = useState('');
  const [activeTab, setActiveTab] = useState<'home' | 'learn' | 'lab' | 'community' | 'profile'>('home');
  const [viewingCourse, setViewingCourse] = useState<Course | null>(null);
  
  // App view settings
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // App Toast notification state
  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'info' | 'success' | 'warning' | 'error' }[]>([]);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<{ message: string; type: 'info' | 'success' | 'warning' | 'error' }>;
      if (customEvent.detail) {
        const id = Math.random().toString();
        const { message, type } = customEvent.detail;
        setToasts((prev) => [...prev, { id, message, type: type || 'success' }]);
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 4500);
      }
    };
    window.addEventListener('cortexx-toast', handleToast);
    return () => {
      window.removeEventListener('cortexx-toast', handleToast);
    };
  }, []);

  // App notification state
  const [notifications, setNotifications] = useState([
    { id: 'n1', text: 'n8n Advanced Agents webinar starting in 15 minutes!' },
    { id: 'n2', text: 'Aarav Patel appreciated your feedback on Steampunk Art.' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Profile modifiers
  const handleAddXP = (xp: number) => {
    setUserProfile((prev) => ({ ...prev, xp: prev.xp + xp }));
  };

  const handleAddCoins = (coins: number) => {
    setUserProfile((prev) => ({ ...prev, coins: prev.coins + coins }));
  };

  const handleUpdateName = (name: string) => {
    setUserName(name);
    setUserProfile((prev) => ({ ...prev, name }));
  };

  const handleCompleteGateway = (studentName: string) => {
    handleUpdateName(studentName);
  };

  // If user has not finalized login credentials, show Splash onboarding gateway
  if (!userName) {
    return <SplashOnboarding onComplete={handleCompleteGateway} />;
  }

  // CORE RENDER HELPER based on Active Tab
  const renderTabContent = () => {
    if (viewingCourse) {
      return (
        <CourseViewer
          course={viewingCourse}
          onBack={() => setViewingCourse(null)}
          onAddXP={handleAddXP}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6 text-white">
            
            {/* HERO PANEL */}
            <div className="p-6 md:p-8 bg-zinc-950/80 border border-orange-500/15 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col md:flex-row justify-between gap-6 items-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="space-y-3 z-10 max-w-xl text-center md:text-left">
                <span className="text-[10px] font-mono tracking-[0.2em] text-orange-400 bg-orange-400/10 px-3.5 py-1 rounded-full border border-orange-400/20 uppercase">
                  COGNITIVE OPERATING PORTAL ACTIVE
                </span>
                <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">
                  Welcome back, <span className="text-orange-500 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">{userProfile.name}</span>
                </h2>
                <p className="text-zinc-400 text-sm leading-relaxed font-sans">
                  Your synaptic path is synchronized. You are currently maintaining a <span className="text-orange-400 font-bold">{userProfile.streak}-day cognitive streak</span>. Review your daily tools lab or join the active masterclass.
                </p>
              </div>

              {/* Status Widgets Grid */}
              <div className="grid grid-cols-2 md:grid-cols-2 gap-3.5 w-full md:w-auto z-10 font-mono text-xs text-center">
                <div className="p-4 bg-black/40 border border-zinc-850 rounded-2xl">
                  <span className="text-[9px] text-zinc-500 uppercase block">Active Streak</span>
                  <div className="flex items-center justify-center gap-1 mt-1 text-orange-500 font-bold text-lg">
                    <Flame className="w-5 h-5 fill-orange-500/20" /> {userProfile.streak}
                  </div>
                </div>
                <div className="p-4 bg-black/40 border border-zinc-850 rounded-2xl">
                  <span className="text-[9px] text-zinc-500 uppercase block">Cognitive Credits</span>
                  <div className="flex items-center justify-center gap-1 mt-1 text-white font-bold text-lg">
                    ⚡ {userProfile.xp} <span className="text-[10px] text-zinc-500 font-normal">XP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TWO COLUMN HOME DASHBOARD */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column (8 columns) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* CONTINUE LEARNING MODULE */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono tracking-wider text-zinc-400 uppercase">SYNAPSE PROGRESS TRACKS</h3>
                  
                  <div className="p-5 bg-[#161616]/70 border border-white/5 rounded-3xl flex flex-col md:flex-row justify-between gap-4 items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-lg shadow-inner border border-orange-500/20">
                        🎓
                      </div>
                      <div>
                        <h4 className="text-xs font-sans font-bold text-white">Foundation AI Course</h4>
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Lesson 3: Gemini and Google AI Studio</p>
                      </div>
                    </div>

                    <button
                      id="resume_learning_btn"
                      onClick={() => setViewingCourse(COURSES[0])}
                      className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-black font-sans font-bold text-xs rounded-xl shadow-[0_0_15px_rgba(255,122,0,0.2)] transition-all cursor-pointer"
                    >
                      RESUME CLASSROOM
                    </button>
                  </div>
                </div>

                {/* FEATURED COURSE CARDS TRACKS */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-mono tracking-wider text-zinc-400 uppercase">ACADEMIC ROADMAP NODES</h3>
                    <button
                      id="see_all_courses_btn"
                      onClick={() => setActiveTab('learn')}
                      className="text-xs font-mono text-orange-500 hover:text-orange-400"
                    >
                      SEE ALL NODES
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {COURSES.slice(1, 3).map((course) => (
                      <div
                        key={course.id}
                        onClick={() => setViewingCourse(course)}
                        className="group bg-[#161616]/60 border border-white/5 rounded-2xl p-4 cursor-pointer hover:border-orange-500/20 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono tracking-wider text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20 uppercase">
                            {course.level}
                          </span>
                          <h4 className="text-xs font-sans font-bold group-hover:text-orange-400 transition-colors">{course.title}</h4>
                          <p className="text-[10px] text-zinc-400 font-sans line-clamp-2 leading-relaxed">{course.description}</p>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t border-zinc-850 mt-3 text-[10px] font-mono text-zinc-500">
                          <span>{course.duration}</span>
                          <span>+{course.xpValue} XP</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TODAY'S AI TIP */}
                <div className="p-5 bg-zinc-950 border border-orange-500/10 rounded-2xl space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-orange-500/5 rounded-full blur-xl" />
                  
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-orange-400 uppercase">DAILY AI ADVICE FOR GUJARAT STUDENTS</span>
                    <button
                      id="next_tip_btn"
                      onClick={() => setCurrentTipIndex((prev) => (prev + 1) % AI_TIPS.length)}
                      className="text-zinc-500 hover:text-zinc-300"
                    >
                      NEXT TIP
                    </button>
                  </div>
                  
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{AI_TIPS[currentTipIndex]}</p>
                </div>

              </div>

              {/* Right Column (4 columns) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* DYNAMIC LEADERBOARD SNIPPET */}
                <div className="p-5 bg-[#161616]/70 border border-white/5 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-850 pb-2">
                    <h4 className="text-xs font-mono text-orange-500 uppercase">TOP ACADEMIC SINKS</h4>
                    <Trophy className="w-4 h-4 text-orange-500" />
                  </div>

                  <div className="space-y-3">
                    {[
                      { rank: 1, name: 'Darshan Mehta', xp: 4890, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80' },
                      { rank: 2, name: 'Anjali Desai', xp: 4120, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80' },
                      { rank: 3, name: userProfile.name, xp: userProfile.xp, avatar: userProfile.avatar }
                    ].map((user, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-mono p-1.5 bg-black/30 rounded-xl">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-zinc-500">{user.rank}</span>
                          <img src={user.avatar} referrerPolicy="no-referrer" className="w-6 h-6 rounded-full" />
                          <span className="text-zinc-300 truncate max-w-[100px]">{user.name}</span>
                        </div>
                        <span className="text-orange-400 font-bold">{user.xp} XP</span>
                      </div>
                    ))}
                  </div>

                  <button
                    id="view_full_ranks_btn"
                    onClick={() => setActiveTab('community')}
                    className="w-full text-center py-2 bg-black/40 border border-zinc-800 hover:border-zinc-700 text-[10px] font-mono tracking-wider rounded-xl transition-all uppercase"
                  >
                    COMPARE FULL LEDGER
                  </button>
                </div>

                {/* QUICK ACTIONS PANEL */}
                <div className="p-5 bg-zinc-950/80 border border-orange-500/10 rounded-3xl space-y-3">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider">Academic Micro-links</span>
                  
                  <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                    <button
                      id="qa_btn_prompt_gen"
                      onClick={() => setActiveTab('lab')}
                      className="p-3 bg-[#161616]/60 border border-zinc-850 hover:border-orange-500/20 rounded-xl transition-all"
                    >
                      PROMPT GEN
                    </button>
                    <button
                      id="qa_btn_verify_cert"
                      onClick={() => setActiveTab('profile')}
                      className="p-3 bg-[#161616]/60 border border-zinc-850 hover:border-orange-500/20 rounded-xl transition-all"
                    >
                      VERIFY NFT
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        );

      case 'learn':
        return (
          <div className="space-y-6 text-white">
            <div className="space-y-1 border-b border-white/5 pb-4">
              <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight">Academic Syllabus Roadmaps</h2>
              <p className="text-xs text-zinc-400 font-mono">CHOOSE A CONVERGED NODE CLASSROOM TO BEGIN SYNERGY</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {COURSES.map((course) => (
                <div
                  key={course.id}
                  onClick={() => setViewingCourse(course)}
                  className="group bg-[#161616]/70 border border-white/5 rounded-3xl overflow-hidden hover:border-orange-500/20 transition-all flex flex-col justify-between cursor-pointer shadow-lg"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    <img
                      src={course.image}
                      alt={course.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161616] to-transparent" />
                    
                    <span className="absolute top-4 left-4 text-[9px] font-mono tracking-wider text-orange-500 bg-black/60 border border-orange-500/20 px-3 py-1 rounded-full">
                      {course.category.toUpperCase()}
                    </span>
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h4 className="text-sm font-sans font-bold text-white group-hover:text-orange-400 transition-colors">{course.title}</h4>
                      <p className="text-[11px] text-zinc-400 font-sans leading-relaxed line-clamp-3">{course.description}</p>
                    </div>

                    <div className="flex justify-between items-center border-t border-zinc-850 pt-4 text-[10px] font-mono text-zinc-500">
                      <span>{course.duration}</span>
                      <span className="text-orange-400 font-bold">+{course.xpValue} XP</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'lab':
        return <AILab />;

      case 'community':
        return (
          <div className="space-y-8">
            <Community onAddXP={handleAddXP} onAddCoins={handleAddCoins} />
            <ProjectHub onAddXP={handleAddXP} onAddCoins={handleAddCoins} />
          </div>
        );

      case 'profile':
        return (
          <ProfileAdmin
            profile={userProfile}
            onUpdateName={handleUpdateName}
            onAddXP={handleAddXP}
            onAddCoins={handleAddCoins}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-white">
      
      {/* GLOBAL MATRIX GRID BACKGROUND */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,122,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,122,0,0.015)_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none z-0" />
      <div className="fixed -top-40 left-1/3 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* FLOATING FRAME-MODE CONTROLLER */}
      <div className="fixed top-4 right-4 z-50 flex gap-1.5 bg-[#161616]/90 border border-white/10 p-1 rounded-xl backdrop-blur-xl shadow-lg">
        <button
          id="toggle_desktop_view"
          onClick={() => setDeviceMode('desktop')}
          className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-mono ${deviceMode === 'desktop' ? 'bg-orange-500 text-black font-bold' : 'text-zinc-400 hover:text-white'}`}
          title="Switch to Widescreen Desktop dashboard layout"
        >
          <Laptop className="w-4 h-4" /> <span className="hidden md:inline">DESKTOP</span>
        </button>
        <button
          id="toggle_mobile_view"
          onClick={() => setDeviceMode('mobile')}
          className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-mono ${deviceMode === 'mobile' ? 'bg-orange-500 text-black font-bold' : 'text-zinc-400 hover:text-white'}`}
          title="Switch to premium mobile app emulator bezel frame"
        >
          <Smartphone className="w-4 h-4" /> <span className="hidden md:inline">MOBILE</span>
        </button>
      </div>

      {/* VIEWPORT CONTROLLER SHELL */}
      <div className="flex items-center justify-center min-h-screen p-0 md:p-4 relative z-10">
        
        {/* DESKTOP OS DASHBOARD MODE */}
        {deviceMode === 'desktop' ? (
          <div className="w-full max-w-7xl min-h-[92vh] flex flex-col justify-between p-4 md:p-8 space-y-8">
            
            {/* WIDESCREEN GLOBAL HEADER */}
            <header className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(255,122,0,0.4)] text-lg">C</div>
                <div>
                  <h1 className="text-md font-sans font-bold tracking-tight">CORTEXX AI</h1>
                  <p className="text-[9px] font-mono text-orange-400/80 tracking-widest uppercase">Where Thinking Meets Technology</p>
                </div>
              </div>

              {/* Status information right */}
              <div className="flex items-center gap-4">
                <div className="flex gap-1 bg-black/40 border border-zinc-850 px-3.5 py-1.5 rounded-xl font-mono text-[11px] items-center">
                  <span className="text-orange-400 font-bold">₹</span>
                  <span className="text-white font-bold">{userProfile.coins} COINS</span>
                </div>

                {/* Notifications Panel */}
                <div className="relative">
                  <button
                    id="desktop_notification_bell"
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2.5 bg-black/40 border border-zinc-850 hover:border-zinc-700 rounded-xl text-zinc-400 hover:text-white relative"
                  >
                    <Bell className="w-4 h-4" />
                    {notifications.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-500 animate-ping" />}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-80 bg-[#161616] border border-white/10 rounded-2xl p-4 shadow-2xl z-50 space-y-3"
                      >
                        <span className="text-[10px] font-mono text-orange-500 uppercase block tracking-wider">Secure Signal Notifications</span>
                        <div className="space-y-2">
                          {notifications.map((n) => (
                            <div key={n.id} className="text-xs font-sans text-zinc-300 p-2 bg-black/30 rounded-lg">
                              {n.text}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Avatar header widget */}
                <div 
                  className="flex items-center gap-2.5 bg-[#161616] border border-white/5 pl-2 pr-3 py-1 rounded-full cursor-pointer hover:border-zinc-700 transition-all"
                  onClick={() => setActiveTab('profile')}
                >
                  <img src={userProfile.avatar} referrerPolicy="no-referrer" className="w-7 h-7 rounded-full border border-orange-500/20" />
                  <span className="text-xs font-mono text-zinc-300 hidden md:inline">{userProfile.name}</span>
                </div>
              </div>
            </header>

            {/* MAIN WORKSPACE VIEWPORTS */}
            <main className="flex-1">
              {renderTabContent()}
            </main>

            {/* DESKTOP TAB NAVIGATION BAR */}
            {!viewingCourse && (
              <nav className="mx-auto max-w-lg bg-[#161616]/95 border border-white/10 p-2 rounded-2xl backdrop-blur-xl flex justify-between gap-1.5 shadow-2xl z-20">
                {[
                  { tab: 'home', label: 'HOME', icon: <Home className="w-4 h-4" /> },
                  { tab: 'learn', label: 'LEARN', icon: <BookOpen className="w-4 h-4" /> },
                  { tab: 'lab', label: 'AI LAB', icon: <Layers className="w-4 h-4" /> },
                  { tab: 'community', label: 'COMMUNITY', icon: <Users className="w-4 h-4" /> },
                  { tab: 'profile', label: 'PROFILE', icon: <User className="w-4 h-4" /> }
                ].map((item) => (
                  <button
                    key={item.tab}
                    id={`nav_btn_${item.tab}`}
                    onClick={() => {
                      setActiveTab(item.tab as any);
                      setViewingCourse(null);
                    }}
                    className={`flex items-center gap-2 px-4.5 py-2.5 rounded-xl text-xs font-mono font-bold transition-all ${activeTab === item.tab ? 'bg-orange-500 text-black shadow-[0_0_15px_rgba(255,122,0,0.3)]' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    {item.icon}
                    <span className="hidden md:inline">{item.label}</span>
                  </button>
                ))}
              </nav>
            )}

          </div>
        ) : (
          /* PREMIUM DUAL PHYSICAL DEVICE PREVIEW */
          <div className="relative w-[390px] h-[780px] bg-black border-[12px] border-zinc-900 rounded-[55px] shadow-[0_0_55px_rgba(255,122,0,0.15)] flex flex-col justify-between overflow-hidden relative z-10 select-none">
            
            {/* Phone Bezel Glare Reflect overlays */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-50 rounded-[43px]" />
            
            {/* Phone Curvature Bezel Corners limits */}
            <div className="absolute top-0 inset-x-0 h-10 bg-black z-40 flex items-center justify-between px-8 text-[11px] font-mono text-zinc-400">
              <span>9:41</span>
              
              {/* Dynamic Camera Notch island */}
              <div className="w-24 h-5.5 bg-black rounded-b-2xl absolute left-1/2 -translate-x-1/2 flex items-center justify-center gap-1">
                <div className="w-2 h-2 rounded-full bg-zinc-950 border border-zinc-900" />
                <div className="w-12 h-1 bg-zinc-950 rounded-full" />
              </div>

              <div className="flex gap-1.5 items-center">
                <span>5G</span>
                <div className="w-5 h-2.5 border border-zinc-400 rounded-sm p-0.5 flex items-center">
                  <div className="w-3.5 h-full bg-orange-500 rounded-2xs" />
                </div>
              </div>
            </div>

            {/* PREVIEW INTERNAL ENVIRONMENT VIEWPORT */}
            <div className="flex-1 overflow-y-auto bg-[#0B0B0B] pt-12 pb-24 scrollbar-none text-white px-2">
              {renderTabContent()}
            </div>

            {/* PHONE SYSTEM HARDWARE HOME BOTTOM STACK */}
            <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black via-black/95 to-transparent z-40 p-3 flex flex-col justify-between">
              
              {/* Navigation Menu tab inside mobile phone stacked bottom */}
              {!viewingCourse && (
                <div className="grid grid-cols-5 bg-zinc-950/90 border border-zinc-850 p-1.5 rounded-2xl">
                  {[
                    { tab: 'home', icon: <Home className="w-4 h-4" /> },
                    { tab: 'learn', icon: <BookOpen className="w-4 h-4" /> },
                    { tab: 'lab', icon: <Layers className="w-4 h-4" /> },
                    { tab: 'community', icon: <Users className="w-4 h-4" /> },
                    { tab: 'profile', icon: <User className="w-4 h-4" /> }
                  ].map((item) => (
                    <button
                      key={item.tab}
                      id={`mobile_nav_${item.tab}`}
                      onClick={() => {
                        setActiveTab(item.tab as any);
                        setViewingCourse(null);
                      }}
                      className={`py-2 rounded-xl flex items-center justify-center transition-all ${activeTab === item.tab ? 'bg-orange-500 text-black shadow-[0_0_12px_rgba(255,122,0,0.3)]' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      {item.icon}
                    </button>
                  ))}
                </div>
              )}

              {/* Physical iOS home indicator stack strip bar line */}
              <div className="w-32 h-1 bg-zinc-700 rounded-full mx-auto mb-1.5" />
            </div>

          </div>
        )}

      </div>

      {/* FLOATING AI SYSTEM ASSISTANT MODULE */}
      <AIAssistant />

      {/* BACKGROUND AMBIENT GLOWS */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#FF7A00] opacity-[0.06] rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-[#FF7A00] opacity-[0.03] rounded-full blur-[100px] pointer-events-none z-0" />

      {/* PREMIUM FLOATING TOAST SYSTEM */}
      <div className="fixed bottom-6 right-6 z-55 flex flex-col gap-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 25, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-[#121212]/95 border border-[#FF7A00]/30 hover:border-[#FF7A00]/60 px-5 py-3.5 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_15px_rgba(255,122,0,0.1)] flex items-center gap-3 backdrop-blur-xl transition-all"
            >
              <div className={`w-2.5 h-2.5 rounded-full ${
                t.type === 'success' ? 'bg-emerald-500 animate-pulse' :
                t.type === 'error' ? 'bg-red-500 animate-pulse' :
                t.type === 'warning' ? 'bg-yellow-500 animate-pulse' : 'bg-blue-400'
              }`} />
              <div className="flex flex-col gap-0.5">
                <span className="text-[9px] font-mono tracking-widest text-[#FF7A00] uppercase font-bold">SYSTEM BROADCAST</span>
                <span className="text-xs font-sans text-zinc-100 font-medium leading-relaxed">{t.message}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
