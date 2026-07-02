import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, MessageSquare, Plus, X, UploadCloud, Eye, Tag, Award, ShieldCheck, Star } from 'lucide-react';
import { showToast } from '../lib/toast';
import { STUDENT_PROJECTS } from '../data';
import { StudentProject } from '../types';

interface Props {
  onAddXP: (xp: number) => void;
  onAddCoins: (coins: number) => void;
}

export default function ProjectHub({ onAddXP, onAddCoins }: Props) {
  const [projects, setProjects] = useState<StudentProject[]>(STUDENT_PROJECTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('AI Art');
  const [newMediaUrl, setNewMediaUrl] = useState('https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80');
  
  // Comment section state
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [commentText, setCommentText] = useState('');
  const [commentsList, setCommentsList] = useState<Record<string, { sender: string; text: string }[]>>({
    'p1': [
      { sender: 'Dr. Vivek Sharma', text: 'This represents excellent usage of negative guidance parameters! Visual alignment is pristine.' },
      { sender: 'Priya Shah', text: 'Stunning lighting details! What base model was used?' }
    ],
    'p2': [
      { sender: 'Aman Patel', text: 'The self-healing workflow is a robust touch. This prevents standard runtime timeout loops.' }
    ]
  });

  const handleLikeProject = (id: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        const hasLiked = !p.hasLiked;
        return {
          ...p,
          likes: hasLiked ? p.likes + 1 : p.likes - 1,
          hasLiked
        };
      }
      return p;
    }));
  };

  const handleUploadProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newProj: StudentProject = {
      id: Math.random().toString(),
      studentName: 'Keval Mistry',
      studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      title: newTitle,
      description: newDesc,
      category: newCategory,
      mediaUrl: newMediaUrl,
      mediaType: 'image',
      ratings: 5.0,
      commentsCount: 0,
      likes: 1,
      hasLiked: true,
      certificateId: 'CORTEXX-SIM-MEMBER'
    };

    setProjects(prev => [newProj, ...prev]);
    setIsModalOpen(false);
    
    // Clear inputs
    setNewTitle('');
    setNewDesc('');
    
    // Reward student
    onAddXP(100);
    onAddCoins(30);
    showToast('Project validated! Awarded +100 XP and +30 Cortexx Coins!', 'success');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedProject) return;

    const newComment = { sender: 'Keval Mistry', text: commentText };
    setCommentsList(prev => ({
      ...prev,
      [selectedProject.id]: [...(prev[selectedProject.id] || []), newComment]
    }));

    setProjects(prev => prev.map(p => {
      if (p.id === selectedProject.id) {
        return { ...p, commentsCount: p.commentsCount + 1 };
      }
      return p;
    }));

    setCommentText('');
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto text-white">
      {/* HUB HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight">Student Project Hub</h2>
          <p className="text-xs text-zinc-400 font-mono">SHOWCASE CREATIVE POWER & ACCUMULATE CERTIFICATES</p>
        </div>

        <button
          id="open_upload_modal_btn"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-black font-sans font-bold text-xs rounded-xl shadow-[0_0_20px_rgba(255,122,0,0.3)] transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" /> SHOWCASE WORK
        </button>
      </div>

      {/* CORE BENTO PORTFOLIO GALLERY */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="group bg-[#161616]/70 border border-white/5 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-orange-500/30 transition-all shadow-xl"
          >
            {/* Project Image */}
            <div className="relative aspect-[4/3] w-full bg-black overflow-hidden">
              <img
                src={proj.mediaUrl}
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              <span className="absolute top-4 left-4 text-[9px] font-mono tracking-wider text-orange-500 bg-black/60 border border-orange-500/20 px-3 py-1 rounded-full backdrop-blur-md">
                {proj.category.toUpperCase()}
              </span>

              {proj.certificateId && (
                <span className="absolute top-4 right-4 text-[9px] font-mono tracking-wider text-emerald-400 bg-black/75 border border-emerald-500/20 px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED CREDENTIAL
                </span>
              )}

              {/* Quick statistics overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500/35" />
                  <span>{proj.ratings} Rating</span>
                </div>
              </div>
            </div>

            {/* Author / Title info */}
            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={proj.studentAvatar}
                    alt={proj.studentName}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full border border-orange-500/25"
                  />
                  <span className="text-xs font-mono text-zinc-300">{proj.studentName}</span>
                </div>
                
                <h4 className="text-sm font-sans font-bold text-white group-hover:text-orange-400 transition-colors">{proj.title}</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">{proj.description}</p>
              </div>

              {/* Interaction Buttons bar */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <button
                  id={`like_project_btn_${proj.id}`}
                  onClick={() => handleLikeProject(proj.id)}
                  className={`flex items-center gap-1.5 text-xs font-mono transition-all ${proj.hasLiked ? 'text-orange-500 scale-105' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                  <Heart className={`w-4 h-4 ${proj.hasLiked ? 'fill-orange-500 text-orange-500' : ''}`} />
                  <span>{proj.likes} Likes</span>
                </button>

                <button
                  id={`view_comments_btn_${proj.id}`}
                  onClick={() => setSelectedProject(proj)}
                  className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{proj.commentsCount} Feedback</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* UPLOAD MODAL DIALOG */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-black/85 backdrop-blur-md" 
              onClick={() => setIsModalOpen(false)} 
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#161616] border border-white/10 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl z-10"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h3 className="text-md font-sans font-bold flex items-center gap-2">
                  <UploadCloud className="w-5 h-5 text-orange-500" /> Showcase Practical AI Work
                </h3>
                <button
                  id="close_upload_modal"
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg bg-black/40 border border-zinc-800 text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleUploadProject} className="space-y-4">
                <div>
                  <label className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Project Title</label>
                  <input
                    id="new_project_title_input"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., Steampunk Cyber-Brain Portal"
                    className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Category</label>
                    <select
                      id="new_project_category_select"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                    >
                      <option>AI Art</option>
                      <option>AI Automation</option>
                      <option>Conversational Agents</option>
                      <option>Research Documents</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Media Source Link</label>
                    <select
                      id="new_project_media_select"
                      value={newMediaUrl}
                      onChange={(e) => setNewMediaUrl(e.target.value)}
                      className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                    >
                      <option value="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80">Cybernetic Brain (Orange glow)</option>
                      <option value="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80">Workflow Analytics (Abstract n8n)</option>
                      <option value="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80">Autonomous Android Face</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">Project Description & Methods Used</label>
                  <textarea
                    id="new_project_desc_input"
                    required
                    rows={4}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Specify model parameters, negative weightings, or tool workflows linked (e.g., Leonardo XL, 7.5 Guidance)..."
                    className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl p-4 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500 resize-none"
                  />
                </div>

                <button
                  id="submit_new_project_btn"
                  type="submit"
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 font-sans font-bold text-xs text-black rounded-xl shadow-[0_0_15px_rgba(255,122,0,0.25)] hover:shadow-[0_0_25px_rgba(255,122,0,0.4)] transition-all cursor-pointer"
                >
                  DEPLOY TO CORTEXX GALLERY STREAM
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FEEDBACK & DISCUSSION MODAL SIDE DRAWER */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setSelectedProject(null)} 
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-full max-w-md h-full bg-[#161616] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl z-10"
            >
              <div className="space-y-6 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="text-sm font-sans font-bold tracking-tight">Technical Review Board</h3>
                  <button
                    id="close_feedback_drawer"
                    onClick={() => setSelectedProject(null)}
                    className="p-1 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-sans font-bold text-orange-500">PROJECT: {selectedProject.title}</h4>
                  <p className="text-[11px] text-zinc-400 font-mono leading-relaxed">{selectedProject.description}</p>
                </div>

                {/* Feedbacks Stream */}
                <div className="space-y-3.5 pt-4">
                  <span className="text-[9px] font-mono text-zinc-500 tracking-wider block uppercase">Activity Streams</span>
                  
                  {(commentsList[selectedProject.id] || []).map((cmt, idx) => (
                    <div key={idx} className="p-3 bg-black/40 border border-zinc-850 rounded-xl space-y-1">
                      <span className="text-[10px] font-mono text-orange-400">{cmt.sender}</span>
                      <p className="text-xs text-zinc-300 font-sans leading-relaxed">{cmt.text}</p>
                    </div>
                  ))}

                  {(commentsList[selectedProject.id] || []).length === 0 && (
                    <p className="text-xs font-mono text-zinc-500 italic">No feedback registered on this deployment node yet.</p>
                  )}
                </div>
              </div>

              {/* Comment submission form at bottom */}
              <form onSubmit={handleAddComment} className="border-t border-white/5 pt-4 mt-4 space-y-2.5">
                <input
                  id="feedback_input"
                  type="text"
                  required
                  placeholder="Draft professional review feedback..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full bg-black/50 border border-zinc-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
                <button
                  id="submit_feedback_btn"
                  type="submit"
                  className="w-full py-2 bg-orange-500 hover:bg-orange-600 font-sans font-bold text-xs text-black rounded-xl transition-all cursor-pointer"
                >
                  SYNCHRONIZE REVIEW PAYLOAD
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
