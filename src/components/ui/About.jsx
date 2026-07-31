import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Briefcase, Cpu, CheckCircle2 } from 'lucide-react';
import { DEVELOPER_INFO, EXPERIENCE } from '../../data/portfolioData';

export function About() {
  return (
    <section id="about" className="relative py-28 px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-purple-500/30 text-xs font-mono text-purple-400 mb-4 uppercase tracking-widest">
          <Cpu className="w-3.5 h-3.5" />
          <span>System Architecture & Bio</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mb-6">
          ENGINEERING THE <span className="text-gradient">3D WEB</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Combining WebGL shaders, React Three Fiber, and robust cloud microservices to craft seamless digital experiences.
        </p>
      </motion.div>

      {/* Grid Content */}
      <div className="grid lg:grid-cols-12 gap-8 items-start mb-20">
        {/* Terminal Window Card */}
        <motion.div
          className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-white/10 overflow-hidden shadow-glass"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Terminal Header Bar */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="font-mono text-xs text-slate-400 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>developer_config.json</span>
            </div>
          </div>

          {/* Terminal Code Snippet */}
          <pre className="font-mono text-xs sm:text-sm text-cyan-300 overflow-x-auto leading-relaxed p-2">
            <code>
{`{
  "name": "${DEVELOPER_INFO.name}",
  "title": "${DEVELOPER_INFO.title}",
  "location": "${DEVELOPER_INFO.location}",
  "stack": [
    "Three.js / React Three Fiber",
    "GLSL Shaders & WebGPU",
    "React 18 & Next.js 14",
    "Node.js & FastAPI",
    "TypeScript & Tailwind CSS"
  ],
  "mission": "Deliver 60FPS high-fidelity 3D web apps.",
  "status": "ONLINE & READY FOR DISPATCH"
}`}
            </code>
          </pre>
        </motion.div>

        {/* Bio Highlights Card */}
        <motion.div
          className="lg:col-span-6 glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 text-white">
              Who I Am & What I Do
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              I am a creative full-stack engineer specializing in 3D WebGL graphics and modern web applications. With over 5 years of commercial experience, I turn complex technical challenges into elegant, highly interactive user experiences.
            </p>

            <div className="space-y-3 mb-8">
              {[
                "Procedural 3D Shader & Mesh Development",
                "High-DPI Retina & WebGL Performance Tuning",
                "Full-Stack API Design & Real-time WebSockets",
                "Clean Architecture & Component-Driven UI"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>CORE ENGINE: R3F + THREE.JS</span>
            <span className="text-cyan-400">100% HARDWARE ACCELERATED</span>
          </div>
        </motion.div>
      </div>

      {/* Experience Timeline */}
      <motion.div
        className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="w-6 h-6 text-purple-400" />
          <h3 className="font-heading text-2xl font-bold text-white">Career Experience Timeline</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {EXPERIENCE.map((exp, idx) => (
            <div key={idx} className="relative pl-6 border-l-2 border-cyan-500/30 hover:border-cyan-400 transition-colors">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#030712] border-2 border-cyan-400"></div>
              <div className="font-mono text-xs text-cyan-400 font-semibold mb-1">{exp.period}</div>
              <h4 className="font-heading text-lg font-bold text-white mb-1">{exp.role}</h4>
              <div className="text-xs text-purple-300 mb-3">{exp.company}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
