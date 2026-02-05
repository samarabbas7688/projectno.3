"use client";
import React from 'react';
import { Github, Linkedin, Twitter, Mail, Cpu, Code, Zap, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Portfolio() {
  
  // RGB Border Animation for Projects
  const rgbBorderStyle = "before:absolute before:inset-0 before:p-[1px] before:bg-[linear-gradient(45deg,#ff0000,#00ff00,#0000ff,#ff0000)] before:rounded-2xl before:-z-10 before:animate-[spin_3s_linear_infinite] before:opacity-50 hover:before:opacity-100 transition-opacity";

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden">
      
      {/* --- DYNAMIC BACKGROUND ANIMATION --- */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Animated Gradient Orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full"
        />
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1 
            animate={{ textShadow: ["0 0 0px #fff", "0 0 10px #06b6d4", "0 0 0px #fff"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xl font-black tracking-tighter"
          >
            SAMAR ABBAS
          </motion.h1>
          <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-bold">
            <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative pt-48 pb-32 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            AI AUTOMATION SPECIALIST
          </motion.div>
          <h2 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
            AUTOMATING <br/><span className="text-cyan-500">FUTURE</span> WORKFLOWS.
          </h2>
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light">
            Samar Abbas here. I build neural-fast web apps and autonomous AI systems that do the heavy lifting for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-black px-10 py-4 rounded-full font-black hover:bg-cyan-400 transition-all flex items-center justify-center gap-2">
              START A PROJECT <ChevronRight size={18} />
            </button>
            <div className="flex gap-4 justify-center items-center px-6 py-4 rounded-full bg-white/5 border border-white/10">
              <a href="#" className="hover:text-cyan-400 transition-colors"><Github size={20}/></a>
              <a href="#" className="hover:text-cyan-400 transition-colors"><Linkedin size={20}/></a>
              <a href="#" className="hover:text-cyan-400 transition-colors"><Twitter size={20}/></a>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="p-10 rounded-[2rem] bg-gradient-to-br from-slate-900 to-black border border-white/5">
            <Code className="text-cyan-500 mb-6" size={48} />
            <h3 className="text-3xl font-bold mb-4">Next.js</h3>
            <p className="text-slate-400 leading-relaxed">Full-stack production ready applications with high performance and TypeScript safety.</p>
          </div>
          <div className="p-10 rounded-[2rem] bg-gradient-to-br from-slate-900 to-black border border-white/5">
            <Cpu className="text-purple-500 mb-6" size={48} />
            <h3 className="text-3xl font-bold mb-4">AI Automation</h3>
            <p className="text-slate-400 leading-relaxed">Connecting GPT-4, Claude, and custom LLMs to your business APIs for 24/7 automation.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION WITH RGB ANIMATION */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center text-sm font-mono tracking-[0.3em] text-cyan-500 mb-4">PORTFOLIO</h3>
          <h2 className="text-center text-4xl md:text-5xl font-black mb-16 italic">LATEST SYSTEMS</h2>
          <div className="grid lg:grid-cols-2 gap-10">
            
            {/* Project 1 */}
            <motion.div whileHover={{ y: -10 }} className={`relative p-1 bg-slate-950 rounded-2xl ${rgbBorderStyle}`}>
               <div className="bg-[#030712] p-8 rounded-2xl h-full">
                  <h4 className="text-2xl font-bold mb-4 text-white">Neural Workflow Engine</h4>
                  <p className="text-slate-400 mb-6">Autonomous pipeline that handles 10,000+ data points using Next.js and AI Agents.</p>
                  <div className="flex gap-2">
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-slate-500">TYPESCRIPT</span>
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-slate-500">AI AGENTS</span>
                  </div>
               </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div whileHover={{ y: -10 }} className={`relative p-1 bg-slate-950 rounded-2xl ${rgbBorderStyle}`}>
               <div className="bg-[#030712] p-8 rounded-2xl h-full">
                  <h4 className="text-2xl font-bold mb-4 text-white">AI Content Factory</h4>
                  <p className="text-slate-400 mb-6">Fully automated content generation and distribution system for SaaS brands.</p>
                  <div className="flex gap-2">
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-slate-500">NEXT.JS</span>
                    <span className="text-[10px] border border-white/10 px-2 py-1 rounded text-slate-500">OPENAI</span>
                  </div>
               </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <footer id="contact" className="py-32 px-6 text-center border-t border-white/5 bg-black/20">
        <h3 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter">HAVE AN IDEA?</h3>
        <a 
          href="mailto:contact@samarabbas.com" 
          className="text-2xl md:text-4xl font-light hover:text-cyan-400 transition-colors border-b border-cyan-500/20 pb-2"
        >
          hello@samarabbas.ai
        </a>
        <p className="mt-20 text-slate-600 text-[10px] tracking-widest uppercase font-bold">
          Design & Code by Samar Abbas — 2026
        </p>
      </footer>

    </div>
  );
}