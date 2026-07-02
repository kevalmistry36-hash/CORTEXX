import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Wallet, Settings, Award, ShieldAlert, BarChart, Plus, CheckCircle, QrCode, Clipboard, FileText, Languages, RefreshCw, Star } from 'lucide-react';
import { showToast } from '../lib/toast';
import { UserProfile } from '../types';

interface Props {
  profile: UserProfile;
  onUpdateName: (name: string) => void;
  onAddXP: (xp: number) => void;
  onAddCoins: (coins: number) => void;
}

export default function ProfileAdmin({ profile, onUpdateName, onAddXP, onAddCoins }: Props) {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'wallet' | 'settings' | 'cert-check'>('profile');

  // Interactive Avatar Customization States
  const [avatarColor, setAvatarColor] = useState('#FF7A00');
  const [avatarEyeStyle, setAvatarEyeStyle] = useState<'laser' | 'goggles' | 'cyclop'>('laser');
  const [avatarAntenna, setAvatarAntenna] = useState(true);

  // Settings
  const [language, setLanguage] = useState<'English' | 'Hindi' | 'Gujarati'>('English');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  // Certificate scanner
  const [certQuery, setCertQuery] = useState('CORTEXX-7241-N8N');
  const [scannedCert, setScannedCert] = useState<any | null>(null);
  const [scanning, setScanning] = useState(false);

  // Admin coupon registry
  const [coupons, setCoupons] = useState([
    { code: 'CORTEXX25', discount: '25%', valid: true },
    { code: 'LAUNCH50', discount: '50%', valid: true }
  ]);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState('30%');

  // GST Invoice simulation
  const [billingPlan, setBillingPlan] = useState('Professional AI Course');
  const [invoiceReady, setInvoiceReady] = useState(false);

  const handleVerifyCert = () => {
    setScanning(true);
    setScannedCert(null);
    setTimeout(() => {
      setScanning(false);
      if (certQuery === 'CORTEXX-7241-N8N') {
        setScannedCert({
          id: 'CORTEXX-7241-N8N',
          student: 'Priya Shah',
          course: 'Professional AI Workflow Automation',
          grade: 'A+ (Distinction)',
          date: 'June 28, 2026',
          cryptographicSignature: '0x9B1E...84C1 (NFT Verified)'
        });
      } else if (certQuery === 'CORTEXX-8931-ART') {
        setScannedCert({
          id: 'CORTEXX-8931-ART',
          student: 'Aarav Patel',
          course: 'Steampunk Game Asset Art Generation',
          grade: 'A (Excellent)',
          date: 'June 15, 2026',
          cryptographicSignature: '0x3F2D...59E2 (NFT Verified)'
        });
      } else {
        showToast('Cryptographic index mismatch. Record unverified.', 'error');
      }
    }, 1000);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    setCoupons(prev => [...prev, { code: newCouponCode.toUpperCase(), discount: newCouponDiscount, valid: true }]);
    setNewCouponCode('');
    onAddXP(30);
    showToast('Academic Coupon payload registered successfully!', 'success');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto text-white">
      {/* PROFILE ROOT HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-orange-600 flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(255,122,0,0.4)]">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight">Student Headquarters</h2>
            <p className="text-xs text-zinc-400 font-mono">ROLE: {isAdminMode ? 'ACADEMIC PRINCIPAL ADMINISTRATOR' : 'SECURE STUDY MEMBER'}</p>
          </div>
        </div>

        {/* ADMIN MODE SWITCH ACCENT */}
        <button
          id="switch_portal_btn"
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`px-4.5 py-2.5 rounded-xl text-xs font-mono tracking-wider border transition-all flex items-center gap-2 ${
            isAdminMode 
              ? 'bg-red-500/15 border-red-500/40 text-red-400 font-bold shadow-[0_0_15px_rgba(239,68,68,0.25)]' 
              : 'bg-orange-500/10 border-orange-500/30 text-orange-400'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          {isAdminMode ? 'SWITCH TO STUDENT PORTAL' : 'SWITCH PORTAL: ADMIN'}
        </button>
      </div>

      {/* CORE STUDENT VIEWPORTS */}
      {!isAdminMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT UTILITIES SUB-TABS (3 cols) */}
          <div className="lg:col-span-3 space-y-2">
            <button
              id="subtab_profile"
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 ${activeTab === 'profile' ? 'bg-orange-500/10 border-orange-500 text-orange-400' : 'bg-black/30 border-white/5 hover:border-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              <User className="w-4.5 h-4.5" />
              <span className="text-xs font-mono font-bold">AVATAR LABS</span>
            </button>
            <button
              id="subtab_wallet"
              onClick={() => setActiveTab('wallet')}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 ${activeTab === 'wallet' ? 'bg-orange-500/10 border-orange-500 text-orange-400' : 'bg-black/30 border-white/5 hover:border-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              <Wallet className="w-4.5 h-4.5" />
              <span className="text-xs font-mono font-bold">WALLET & INVOICES</span>
            </button>
            <button
              id="subtab_certs"
              onClick={() => setActiveTab('cert-check')}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 ${activeTab === 'cert-check' ? 'bg-orange-500/10 border-orange-500 text-orange-400' : 'bg-black/30 border-white/5 hover:border-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              <Award className="w-4.5 h-4.5" />
              <span className="text-xs font-mono font-bold">NFT CRYPTO VERIFIER</span>
            </button>
            <button
              id="subtab_settings"
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 ${activeTab === 'settings' ? 'bg-orange-500/10 border-orange-500 text-orange-400' : 'bg-black/30 border-white/5 hover:border-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              <Settings className="w-4.5 h-4.5" />
              <span className="text-xs font-mono font-bold">SETTINGS MODULE</span>
            </button>
          </div>

          {/* RIGHT INTERACTIVE CARD PANEL (9 cols) */}
          <div className="lg:col-span-9 bg-[#161616]/80 border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative min-h-[420px]">
            <div className="absolute top-0 right-0 w-44 h-44 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

            <AnimatePresence mode="wait">
              
              {/* TAB 1: PROFILE / AVATAR LABS */}
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                >
                  {/* Left: Avatar Customizer controls */}
                  <div className="space-y-5">
                    <div>
                      <span className="text-[9px] font-mono tracking-wider text-orange-500 uppercase block">Cognitive Avatar Core</span>
                      <h3 className="text-md font-sans font-bold text-white mt-1">Custom Dynamic Avatar Plating</h3>
                    </div>

                    <div className="space-y-4 text-xs font-mono">
                      <div className="space-y-2">
                        <label className="text-zinc-400 flex justify-between">
                          <span>CORE GLOW COATING</span>
                          <span className="text-orange-400 font-bold">{avatarColor}</span>
                        </label>
                        <div className="flex gap-2">
                          {['#FF7A00', '#FF3E00', '#9E00FF', '#00F0FF', '#10B981'].map(c => (
                            <button
                              key={c}
                              id={`avatar_color_${c.replace('#', '')}`}
                              onClick={() => setAvatarColor(c)}
                              className={`w-6 h-6 rounded-full border transition-all ${avatarColor === c ? 'scale-110 border-white shadow-[0_0_10px_currentColor]' : 'border-transparent'}`}
                              style={{ backgroundColor: c, color: c }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-zinc-400 block">VISUAL OPTICAL ARRAY</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['laser', 'goggles', 'cyclop'] as const).map(opt => (
                            <button
                              key={opt}
                              id={`avatar_eye_${opt}`}
                              onClick={() => setAvatarEyeStyle(opt)}
                              className={`py-2 rounded-xl border text-[10px] transition-all ${avatarEyeStyle === opt ? 'bg-orange-500 text-black font-bold border-orange-400' : 'bg-black/40 border-zinc-800 text-zinc-400 hover:text-white'}`}
                            >
                              {opt.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between py-2 border-t border-white/5">
                        <span className="text-zinc-400">SIGNAL RECEIVER ANTENNA</span>
                        <button
                          id="avatar_antenna_toggle"
                          onClick={() => setAvatarAntenna(!avatarAntenna)}
                          className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${avatarAntenna ? 'bg-orange-500' : 'bg-zinc-800'}`}
                        >
                          <div className={`w-4 h-4 bg-black rounded-full transition-transform duration-300 transform ${avatarAntenna ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Render Vector Customizable Avatar */}
                  <div className="flex flex-col items-center justify-center p-6 bg-black/40 border border-zinc-850 rounded-2xl relative overflow-hidden">
                    <svg viewBox="0 0 200 200" className="w-44 h-44 drop-shadow-[0_0_20px_rgba(255,122,0,0.3)]">
                      {/* Body plating */}
                      <rect x="65" y="100" width="70" height="70" rx="15" fill="#161616" stroke={avatarColor} strokeWidth="3" />
                      
                      {/* Signal lines */}
                      <line x1="85" y1="120" x2="115" y2="120" stroke={avatarColor} strokeWidth="2.5" />
                      <line x1="85" y1="140" x2="115" y2="140" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" />

                      {/* Head neck */}
                      <rect x="90" y="85" width="20" height="15" fill="#333333" />

                      {/* Head Plating */}
                      <rect x="50" y="35" width="100" height="55" rx="12" fill="#0F0F0F" stroke={avatarColor} strokeWidth="3" />

                      {/* Antenna */}
                      {avatarAntenna && (
                        <g>
                          <line x1="100" y1="35" x2="100" y2="15" stroke={avatarColor} strokeWidth="3" />
                          <circle cx="100" cy="15" r="5" fill="#FFFFFF" style={{ filter: 'drop-shadow(0 0 5px ' + avatarColor + ')' }} />
                        </g>
                      )}

                      {/* Eyewear Styles */}
                      {avatarEyeStyle === 'laser' && (
                        <g>
                          <circle cx="80" cy="58" r="8" fill="#000000" stroke={avatarColor} strokeWidth="2" />
                          <circle cx="120" cy="58" r="8" fill="#000000" stroke={avatarColor} strokeWidth="2" />
                          <circle cx="80" cy="58" r="3" fill="#FFFFFF" />
                          <circle cx="120" cy="58" r="3" fill="#FFFFFF" />
                          <line x1="88" y1="58" x2="112" y2="58" stroke="#FF3E00" strokeWidth="2" />
                        </g>
                      )}

                      {avatarEyeStyle === 'goggles' && (
                        <rect x="65" y="48" width="70" height="18" rx="5" fill={avatarColor} />
                      )}

                      {avatarEyeStyle === 'cyclop' && (
                        <g>
                          <circle cx="100" cy="58" r="12" fill="#000000" stroke={avatarColor} strokeWidth="2" />
                          <circle cx="100" cy="58" r="5" fill="#FFFFFF" />
                        </g>
                      )}

                      {/* Mouth panel */}
                      <rect x="80" y="75" width="40" height="4" rx="2" fill={avatarColor} opacity="0.8" />
                    </svg>

                    <h4 className="text-xs font-mono text-zinc-400 mt-4">KEVAL MISTRY</h4>
                    <span className="text-[10px] text-zinc-500 font-mono">NODE COG-8941</span>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: WALLET & INVOICES */}
              {activeTab === 'wallet' && (
                <motion.div
                  key="wallet"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Wallet card info */}
                    <div className="p-5 bg-zinc-950 border border-zinc-850 rounded-2xl flex flex-col justify-between h-44 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-xl" />
                      <div className="flex justify-between items-center text-zinc-400 text-xs font-mono">
                        <span>CORTEXX COINS LEDGER</span>
                        <span>NODE v2.4</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-3xl font-sans font-black text-orange-500">{profile.coins}</span> <span className="text-xs text-zinc-400 font-mono">COINS</span>
                        <p className="text-[10px] text-zinc-500 font-mono">Equivalent to ~₹{profile.coins * 1.5} Educational Discount Value</p>
                      </div>
                      <button
                        id="mine_coins_btn"
                        onClick={() => {
                          onAddCoins(50);
                          onAddXP(20);
                          showToast('Synapse pulse simulated! Awarded +50 Cortexx Coins.', 'success');
                        }}
                        className="py-1.5 bg-[#161616] border border-zinc-800 hover:border-orange-500 rounded-xl text-[10px] font-mono tracking-wider transition-colors"
                      >
                        SIMULATE SYNERGY HARVEST
                      </button>
                    </div>

                    {/* Invoice setup controls */}
                    <div className="p-5 bg-black/40 border border-zinc-850 rounded-2xl space-y-4">
                      <div>
                        <span className="text-[9px] font-mono text-orange-500 uppercase block">GST Billing Registry</span>
                        <h4 className="text-xs font-sans font-bold text-white mt-1">Verify Course Enrollment Invoice</h4>
                      </div>

                      <div className="space-y-2.5">
                        <select
                          id="invoice_plan_select"
                          value={billingPlan}
                          onChange={(e) => setBillingPlan(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-300 focus:outline-none"
                        >
                          <option>Foundation AI Course (₹2500)</option>
                          <option>Professional AI Course (₹4000)</option>
                          <option>Master Automation with n8n (₹6000)</option>
                          <option>Teacher AI Training Workshop (₹499)</option>
                        </select>

                        <button
                          id="generate_gst_invoice"
                          onClick={() => setInvoiceReady(true)}
                          className="w-full py-2 bg-orange-500 text-black font-sans font-bold text-xs rounded-xl"
                        >
                          GENERATE GST INVOICE SHEET
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* GST Invoice Details rendering */}
                  {invoiceReady && (
                    <div className="p-5 bg-zinc-950 border border-orange-500/20 rounded-2xl space-y-3 font-mono text-[10px] text-zinc-400">
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="font-bold text-orange-500">CORTEXX INVOICE DEPLOYMENT</span>
                        <span>DATE: {new Date().toLocaleDateString()}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p>Billed To: Keval Mistry</p>
                          <p>Email: Kevalmistry36@gmail.com</p>
                          <p>State: Gujarat, India</p>
                        </div>
                        <div className="text-right">
                          <p>Provider: Cortexx AI Institute</p>
                          <p>GSTIN: 24CORTEXX2026A1Z0</p>
                          <p>Status: VERIFIED PAID</p>
                        </div>
                      </div>
                      <div className="border-t border-b border-zinc-800 py-2 my-2 flex justify-between font-bold text-white">
                        <span>{billingPlan}</span>
                        <span>₹{billingPlan.includes('2500') ? '2500' : billingPlan.includes('4000') ? '4000' : billingPlan.includes('6000') ? '6000' : '499'}.00</span>
                      </div>
                      <div className="text-right text-xs">
                        <p>CGST (9%): Verified</p>
                        <p>SGST (9%): Verified</p>
                        <p className="font-bold text-orange-400 mt-1">TOTAL INCLUSIVE: ₹{billingPlan.includes('2500') ? '2500' : billingPlan.includes('4000') ? '4000' : billingPlan.includes('6000') ? '6000' : '499'}.00</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 3: CERTIFICATES NFT CHECKER */}
              {activeTab === 'cert-check' && (
                <motion.div
                  key="cert-check"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <div>
                      <span className="text-[9px] font-mono text-orange-500 uppercase block">Cryptographic verification scanner</span>
                      <h3 className="text-md font-sans font-bold text-white mt-1">Academic Certificate NFT Authenticator</h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      Enter any academic certificate ID below (e.g. <span className="font-mono text-orange-500 cursor-pointer" onClick={() => setCertQuery('CORTEXX-7241-N8N')}>CORTEXX-7241-N8N</span> or <span className="font-mono text-orange-500 cursor-pointer" onClick={() => setCertQuery('CORTEXX-8931-ART')}>CORTEXX-8931-ART</span>) to verify its security signature and registry logs.
                    </p>
                  </div>

                  <div className="flex gap-2 bg-black/40 border border-zinc-800 p-1.5 rounded-xl">
                    <input
                      id="cert_verification_input"
                      type="text"
                      placeholder="Enter Certificate Registry ID..."
                      value={certQuery}
                      onChange={(e) => setCertQuery(e.target.value)}
                      className="flex-grow bg-transparent px-3 text-xs focus:outline-none text-white font-mono uppercase"
                    />
                    <button
                      id="verify_cert_btn"
                      onClick={handleVerifyCert}
                      className="px-5 py-2 bg-orange-500 text-black text-xs font-sans font-bold rounded-lg cursor-pointer"
                    >
                      {scanning ? 'VERIFYING...' : 'VERIFY'}
                    </button>
                  </div>

                  {scannedCert && (
                    <motion.div
                      initial={{ scale: 0.98, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-5 bg-black/60 border border-emerald-500/20 rounded-2xl space-y-4 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />
                      
                      <div className="flex justify-between items-center border-b border-zinc-800 pb-2.5 text-[10px] font-mono text-emerald-400">
                        <span>REGISTRY STATUS: AUTHENTIC CERTIFICATE</span>
                        <QrCode className="w-4 h-4 text-emerald-400" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                        <div>
                          <span className="text-[10px] text-zinc-500 block">STUDENT BENEFICIARY</span>
                          <span className="text-white font-sans font-bold block mt-0.5">{scannedCert.student}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-500 block">REGISTRY DATE</span>
                          <span className="text-white block mt-0.5">{scannedCert.date}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-500 block">COURSE ROADMAP</span>
                          <span className="text-white font-sans font-bold block mt-0.5">{scannedCert.course}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-500 block">GRADE EVALUATION</span>
                          <span className="text-white block mt-0.5">{scannedCert.grade}</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-zinc-800 text-[10px] font-mono text-zinc-500 flex justify-between">
                        <span>SIGNATURE HASH: {scannedCert.cryptographicSignature}</span>
                        <span className="text-emerald-400 font-bold uppercase">Linked to GDG Gujarat Ledger</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* TAB 4: SETTINGS */}
              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono tracking-wider text-orange-500 uppercase flex items-center gap-1.5 border-b border-white/5 pb-2">
                      <Languages className="w-4 h-4" /> Academic Language Settings
                    </h4>

                    <div className="grid grid-cols-3 gap-3">
                      {(['English', 'Hindi', 'Gujarati'] as const).map(lang => (
                        <button
                          key={lang}
                          id={`lang_opt_${lang}`}
                          onClick={() => setLanguage(lang)}
                          className={`py-3 rounded-2xl border text-xs font-mono transition-all ${language === lang ? 'bg-orange-500 text-black font-bold border-orange-400 shadow-[0_0_10px_rgba(255,122,0,0.2)]' : 'bg-black/30 border-zinc-855 text-zinc-400'}`}
                        >
                          {lang.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl space-y-2 text-xs text-zinc-400">
                    <span className="text-[9px] font-mono text-orange-500 block uppercase">Telemetry Backup</span>
                    <p>All laboratory files, notes scratchpads, customizable avatars, and course evaluation credits are safely stored inside secure browser storage.</p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* SECURE PRINCIPAL ADMIN DASHBOARD PANEL */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* SECURE ANALYTICS SUMMARY (2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#161616]/70 border border-white/5 p-4 rounded-2xl text-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">Active Enrollments</span>
                <span className="text-xl font-sans font-black text-orange-500">1,480</span>
                <span className="text-[9px] font-mono text-zinc-500 block mt-1">+12% this month</span>
              </div>
              <div className="bg-[#161616]/70 border border-white/5 p-4 rounded-2xl text-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">Certified Teachers</span>
                <span className="text-xl font-sans font-black text-white">28</span>
                <span className="text-[9px] font-mono text-zinc-500 block mt-1">Gujarat Chapter</span>
              </div>
              <div className="bg-[#161616]/70 border border-white/5 p-4 rounded-2xl text-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">Weekly Revenue</span>
                <span className="text-xl font-sans font-black text-orange-500">₹1,84,500</span>
                <span className="text-[9px] font-mono text-zinc-500 block mt-1">GST inclusive</span>
              </div>
            </div>

            {/* Simulated interactive analytical SVG graph bar */}
            <div className="bg-[#161616]/75 border border-white/5 p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
                <h4 className="text-xs font-mono text-orange-500 uppercase tracking-wider">SECURE MONTHLY INCOME LEDGER (2026)</h4>
                <span className="text-[10px] font-mono text-zinc-500">COMPILING TELEMETRY STATS</span>
              </div>

              <div className="flex items-end gap-3 h-44 pt-4 border-b border-zinc-850">
                {[
                  { month: 'Jan', val: 40 },
                  { month: 'Feb', val: 55 },
                  { month: 'Mar', val: 75 },
                  { month: 'Apr', val: 90 },
                  { month: 'May', val: 120 },
                  { month: 'Jun', val: 145 }
                ].map((stat, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${stat.val}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="w-full bg-orange-500 rounded-t-lg relative group"
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-orange-400 font-mono text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {stat.val}k
                      </div>
                    </motion.div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">{stat.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: ADMIN CONTROLS, COUPONS, AND SETTINGS (1 column) */}
          <div className="space-y-6">
            {/* Create dynamic discount coupons */}
            <div className="bg-[#161616]/70 border border-white/5 p-5 rounded-3xl space-y-4">
              <h4 className="text-xs font-mono text-orange-500 uppercase tracking-wider border-b border-zinc-850 pb-2.5">
                DISCOUNT COUPON GENERATOR
              </h4>

              <form onSubmit={handleCreateCoupon} className="space-y-3">
                <div>
                  <label className="block text-[9px] font-mono text-zinc-400 uppercase mb-1.5">Coupon code name</label>
                  <input
                    id="coupon_code_input"
                    type="text"
                    required
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value)}
                    placeholder="e.g. SPECIAL30"
                    className="w-full bg-black border border-zinc-800 focus:border-orange-500 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-zinc-400 uppercase mb-1.5">Discount Value</label>
                  <select
                    id="coupon_discount_select"
                    value={newCouponDiscount}
                    onChange={(e) => setNewCouponDiscount(e.target.value)}
                    className="w-full bg-black border border-zinc-800 rounded-xl px-2.5 py-2 text-xs"
                  >
                    <option>10%</option>
                    <option>25%</option>
                    <option>30%</option>
                    <option>50%</option>
                  </select>
                </div>

                <button
                  id="submit_coupon_btn"
                  type="submit"
                  className="w-full py-2 bg-orange-500 text-black font-sans font-bold text-xs rounded-xl"
                >
                  INJECT COUPON TO SCHEMATICS
                </button>
              </form>

              {/* Coupons List */}
              <div className="space-y-2 pt-2">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block">Active Registered Coupons</span>
                {coupons.map((cp, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs font-mono bg-black/40 px-3 py-2 rounded-xl border border-zinc-850">
                    <span className="text-orange-400 font-bold">{cp.code}</span>
                    <span className="text-zinc-500">{cp.discount} Off</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
