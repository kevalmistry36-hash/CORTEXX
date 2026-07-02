import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Cpu, Users, Fingerprint, Chrome, Apple, ArrowRight, Eye, RefreshCw } from 'lucide-react';
import Brain3D from './Brain3D';

interface Props {
  onComplete: (studentName: string) => void;
}

export default function SplashOnboarding({ onComplete }: Props) {
  const [step, setStep] = useState<'splash' | 'onboarding' | 'login'>('splash');
  const [slideIndex, setSlideIndex] = useState(0);
  const [studentName, setStudentName] = useState('Keval Mistry');
  const [email, setEmail] = useState('Kevalmistry36@gmail.com');
  const [otpMode, setOtpMode] = useState(false);
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [biometricSuccess, setBiometricSuccess] = useState(false);
  const [robotState, setRobotState] = useState<'idle' | 'happy' | 'thinking'>('idle');

  // Skip splash automatically after 5 seconds if not manual
  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => {
        setStep('onboarding');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const onboardingSlides = [
    {
      title: 'Learn AI Skills',
      description: 'Hands-on training across 28+ cutting-edge tools including Leonardo, Gemini, n8n, ElevenLabs, and more.',
      icon: <Cpu className="w-16 h-16 text-orange-500" />,
      tag: 'FOUNDATIONAL PRACTICE'
    },
    {
      title: 'Build Real Projects',
      description: 'Develop functional automation loops, generative art portfolios, and conversational agents. Stop learning theory—start building.',
      icon: <Sparkles className="w-16 h-16 text-orange-500" />,
      tag: 'PORTFOLIO DEVELOPMENT'
    },
    {
      title: 'Become Future Ready',
      description: 'Tailored paths for beginners, professional creators, school children (ages 12-18), and school teachers seeking 10x workflow speeds.',
      icon: <Shield className="w-16 h-16 text-orange-500" />,
      tag: 'CAREER PROGRESSION'
    },
    {
      title: 'Join Cortexx Community',
      description: 'Interact with certified educators, find partners, showcase works in the Project Hub, and access exclusive live webinars.',
      icon: <Users className="w-16 h-16 text-orange-500" />,
      tag: 'NETWORKING ECOSYSTEM'
    }
  ];

  const handleNextSlide = () => {
    if (slideIndex < onboardingSlides.length - 1) {
      setSlideIndex(slideIndex + 1);
    } else {
      setStep('login');
    }
  };

  const handleFingerprintScan = () => {
    setBiometricScanning(true);
    setRobotState('thinking');
    setTimeout(() => {
      setBiometricScanning(false);
      setBiometricSuccess(true);
      setRobotState('happy');
      // complete login
      setTimeout(() => {
        onComplete(studentName || 'Keval Mistry');
      }, 8000);
    }, 1500);
  };

  const handleStandardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setRobotState('thinking');
    setTimeout(() => {
      onComplete(studentName || 'Keval Mistry');
    }, 1000);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0B0B0B] text-white flex flex-col justify-between overflow-hidden">
      
      {/* GRID MATRIX DECORATION */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,122,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,122,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* TOP GLOW ACCENTS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* RENDER ACTIVE STAGE */}
      <AnimatePresence mode="wait">
        
        {/* STAGE 1: CINEMATIC SPLASH */}
        {step === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10"
          >
            <Brain3D />

            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              CORTEXX <span className="text-orange-500 font-extrabold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">AI INSTITUTE</span>
            </motion.h1>

            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.8 }}
              transition={{ delay: 0.8 }}
              className="mt-3 text-sm font-mono tracking-[0.25em] text-orange-400/90"
            >
              WHERE THINKING MEETS TECHNOLOGY
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="mt-10"
            >
              <button
                id="init_bridge_btn"
                onClick={() => setStep('onboarding')}
                className="group relative px-8 py-3 bg-[#161616] border border-orange-500/40 rounded-full font-mono text-xs tracking-widest text-orange-400 hover:text-white hover:border-orange-500 overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(255,122,0,0.1)] hover:shadow-[0_0_30px_rgba(255,122,0,0.25)]"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-orange-500/10 to-orange-600/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                INITIALIZE COGNITIVE BRIDGE
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* STAGE 2: ONBOARDING */}
        {step === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex-1 flex flex-col justify-between p-6 md:p-12 z-10 max-w-4xl mx-auto w-full"
          >
            {/* Header / Logo */}
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(255,122,0,0.5)]">C</div>
                <span className="font-sans font-bold text-sm tracking-wider">CORTEXX AI</span>
              </div>
              <button 
                id="skip_onboard_btn"
                onClick={() => setStep('login')}
                className="text-xs font-mono text-zinc-400 hover:text-orange-500 transition-colors"
              >
                SKIP SYSTEM INTRO
              </button>
            </div>

            {/* Slider Content */}
            <div className="my-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-6">
              <div className="flex justify-center md:order-2">
                <motion.div 
                  key={slideIndex}
                  initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="relative w-64 h-64 bg-zinc-900/80 rounded-3xl border border-orange-500/20 shadow-2xl flex items-center justify-center backdrop-blur-xl group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-purple-500/10 opacity-60" />
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                  
                  {/* Decorative orbital rings */}
                  <div className="absolute w-48 h-48 border border-orange-500/5 rounded-full animate-spin [animation-duration:15s]" />
                  <div className="absolute w-36 h-36 border border-white/5 rounded-full animate-spin [animation-duration:8s] [animation-direction:reverse]" />

                  <div className="relative z-10">
                    {onboardingSlides[slideIndex].icon}
                  </div>
                </motion.div>
              </div>

              <div className="space-y-6 md:order-1">
                <span className="text-[10px] font-mono tracking-widest text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                  {onboardingSlides[slideIndex].tag}
                </span>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight">
                      {onboardingSlides[slideIndex].title}
                    </h2>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                      {onboardingSlides[slideIndex].description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Progress Indicators */}
                <div className="flex gap-2 pt-4">
                  {onboardingSlides.map((_, i) => (
                    <button
                      key={i}
                      id={`onboard_indicator_${i}`}
                      onClick={() => setSlideIndex(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${slideIndex === i ? 'w-8 bg-orange-500' : 'w-2 bg-zinc-700'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-zinc-800/60">
              <span className="text-xs font-mono text-zinc-500">SECTION 0{slideIndex + 1} / 04</span>
              <button
                id="next_slide_btn"
                onClick={handleNextSlide}
                className="flex items-center gap-2 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-black font-sans font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(255,122,0,0.3)] transition-all"
              >
                {slideIndex === onboardingSlides.length - 1 ? 'GET STARTED' : 'CONTINUE'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STAGE 3: LOGIN */}
        {step === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-6 z-10 max-w-md w-full mx-auto"
          >
            {/* REACTIVE AI ROBOT */}
            <div className="mb-4 flex flex-col items-center">
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: 'easeInOut'
                }}
                className="w-20 h-20 bg-zinc-900 border-2 border-orange-500/40 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(255,122,0,0.15)] overflow-hidden"
              >
                <div className="flex flex-col items-center gap-1.5">
                  <div className="flex gap-4">
                    {/* Eyes */}
                    <motion.div 
                      animate={robotState === 'thinking' ? { scaleY: [1, 0.2, 1] } : robotState === 'happy' ? { scaleX: 1.3, scaleY: 0.8 } : {}}
                      transition={robotState === 'thinking' ? { repeat: Infinity, duration: 1 } : {}}
                      className="w-3 h-3 bg-orange-500 rounded-full" 
                    />
                    <motion.div 
                      animate={robotState === 'thinking' ? { scaleY: [1, 0.2, 1] } : robotState === 'happy' ? { scaleX: 1.3, scaleY: 0.8 } : {}}
                      transition={robotState === 'thinking' ? { repeat: Infinity, duration: 1 } : {}}
                      className="w-3 h-3 bg-orange-500 rounded-full" 
                    />
                  </div>
                  {/* Mouth */}
                  <motion.div 
                    animate={robotState === 'happy' ? { borderRadius: '0px 0px 8px 8px', height: '6px' } : {}}
                    className="w-6 h-1 bg-orange-500 rounded-full transition-all" 
                  />
                </div>
              </motion.div>
              <span className="text-[10px] font-mono tracking-widest text-orange-400 mt-2">
                {robotState === 'idle' ? 'CORTEXX GATEKEEPER ONLINE' : robotState === 'thinking' ? 'PROCESSING LOGICAL NODE...' : 'ACCESS AUTHORIZED!'}
              </span>
            </div>

            {/* GLASS CARD CONTAINER */}
            <div className="w-full bg-[#161616]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl" />

              <div className="text-center space-y-1">
                <h2 className="text-2xl font-sans font-bold">Initialize Portal</h2>
                <p className="text-xs text-zinc-400 font-mono">SECURE ACADEMIC GATEWAY</p>
              </div>

              {/* SIMULATED BIOMETRICS ACCORDION */}
              <div className="space-y-3">
                <div className="p-4 bg-black/40 border border-orange-500/20 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden">
                  <div className="absolute -top-12 -left-12 w-24 h-24 bg-orange-500/5 rounded-full blur-xl" />
                  
                  <span className="text-xs font-mono text-orange-500 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" /> PREFERRED ACCESS: SECURE PASSKEYS
                  </span>

                  <button
                    id="scan_fingerprint_btn"
                    onClick={handleFingerprintScan}
                    disabled={biometricScanning || biometricSuccess}
                    className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      biometricSuccess 
                        ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                        : biometricScanning 
                        ? 'bg-orange-500/20 border-orange-500 animate-pulse' 
                        : 'bg-zinc-900 border border-zinc-700/60 hover:border-orange-500 shadow-[0_0_15px_rgba(0,0,0,0.5)]'
                    }`}
                  >
                    {biometricScanning ? (
                      <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
                    ) : biometricSuccess ? (
                      <span className="text-white font-bold text-lg">✓</span>
                    ) : (
                      <Fingerprint className="w-8 h-8 text-orange-400 hover:text-orange-500 transition-colors" />
                    )}
                  </button>
                  <p className="text-[10px] text-zinc-400 font-mono">
                    {biometricSuccess 
                      ? `Welcome back, ${studentName}! Synchronizing core...` 
                      : biometricScanning 
                      ? 'Authenticating biometric payload...' 
                      : 'Scan Fingerprint or simulate Face ID to log in'}
                  </p>
                </div>
              </div>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-zinc-800"></div>
                <span className="flex-shrink mx-4 text-zinc-500 text-[10px] font-mono">OR USE CREDENTIALS</span>
                <div className="flex-grow border-t border-zinc-800"></div>
              </div>

              {/* STANDARD FORM */}
              <form onSubmit={handleStandardLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 tracking-wider mb-1.5 uppercase">Student Name</label>
                  <input
                    id="student_name_input"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 tracking-wider mb-1.5 uppercase">Email Address</label>
                  <input
                    id="email_input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <button
                  id="authorize_access_btn"
                  type="submit"
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-black font-sans font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(255,122,0,0.2)] hover:shadow-[0_0_25px_rgba(255,122,0,0.35)] transition-all flex items-center justify-center gap-2"
                >
                  AUTHORIZE SECURE ACCESS
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* SIGN-IN OPTIONS */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <button 
                  id="google_signin_btn"
                  type="button" 
                  onClick={() => {
                    setStudentName('Google Student');
                    onComplete('Google Student');
                  }}
                  className="flex items-center justify-center gap-2 p-2.5 bg-black/40 border border-zinc-800 hover:border-zinc-700 rounded-xl hover:bg-zinc-900 transition-all text-zinc-300"
                >
                  <Chrome className="w-4 h-4" /> Google
                </button>
                <button 
                  id="apple_signin_btn"
                  type="button" 
                  onClick={() => {
                    setStudentName('Apple Student');
                    onComplete('Apple Student');
                  }}
                  className="flex items-center justify-center gap-2 p-2.5 bg-black/40 border border-zinc-800 hover:border-zinc-700 rounded-xl hover:bg-zinc-900 transition-all text-zinc-300"
                >
                  <Apple className="w-4 h-4" /> Apple
                </button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* FOOTER */}
      <div className="w-full py-4 text-center text-[10px] font-mono text-zinc-600 border-t border-zinc-950 bg-[#070707] z-10">
        CORTEXX AI INSTITUTE | PARTNER OF GOOGLE DEVELOPERS GROUP GUJARAT | INFRASTRUCTURE SECURE v2.4.1
      </div>
    </div>
  );
}
