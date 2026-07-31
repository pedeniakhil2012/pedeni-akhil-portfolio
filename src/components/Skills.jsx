import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Code, Layers, Smartphone, Layout, GitBranch, Zap, Brain, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

export function Skills() {
  const getSkillIcon = (name) => {
    switch (name) {
      case 'HTML5': return <Code className="w-5 h-5 text-[#D9A441]" />;
      case 'CSS3': return <Layout className="w-5 h-5 text-[#D9A441]" />;
      case 'JavaScript': return <Zap className="w-5 h-5 text-[#D9A441]" />;
      case 'Java': return <Cpu className="w-5 h-5 text-[#D9A441]" />;
      case 'AI-Assisted Development': return <Brain className="w-5 h-5 text-[#D9A441]" />;
      case 'Web Development': return <Layers className="w-5 h-5 text-[#D9A441]" />;
      case 'Mobile Application Dev': return <Smartphone className="w-5 h-5 text-[#D9A441]" />;
      case 'UI/UX Fundamentals': return <Sparkles className="w-5 h-5 text-[#D9A441]" />;
      case 'Git & GitHub': return <GitBranch className="w-5 h-5 text-[#D9A441]" />;
      default: return <CheckCircle2 className="w-5 h-5 text-[#D9A441]" />;
    }
  };

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, scale: 0.86, y: 70 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="relative py-12 sm:py-32 px-3 sm:px-6 max-w-7xl mx-auto z-10 overflow-hidden"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <span className="w-8 h-[1px] bg-[#D9A441]"></span>
        <span className="font-mono text-xs text-[#D9A441] uppercase tracking-[0.3em]">
          02 // SKILL SHOWCASE
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4 sm:gap-6">
        <div>
          <h2 className="font-heading text-2xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-none break-words">
            TECHNICAL <span className="text-[#D9A441]">CAPABILITIES</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-mono text-[#A0A0A0] max-w-md uppercase tracking-wider">
          A CULTIVATED STACK OF MODERN WEB TECHNOLOGIES, AI WORKFLOWS, AND CREATIVE UI/UX PRINCIPLES.
        </p>
      </div>

      {/* 10 Skill Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {SKILLS.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="gold-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#111111] border border-[#D9A441]/30 group-hover:border-[#D9A441] transition-colors">
                  {getSkillIcon(skill.name)}
                </div>
                <span className="font-mono text-[10px] text-[#D9A441] px-2.5 py-1 rounded-full bg-[#111111] border border-[#D9A441]/20 uppercase tracking-widest">
                  {skill.level}
                </span>
              </div>

              <h3 className="font-heading text-base sm:text-lg font-bold text-white group-hover:text-[#D9A441] transition-colors mb-2">
                {skill.name}
              </h3>
              <p className="text-xs text-[#A0A0A0] leading-relaxed mb-3 sm:mb-4">
                {skill.desc}
              </p>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-[#D9A441]/10 flex items-center justify-between text-[10px] font-mono text-[#A0A0A0] group-hover:text-white transition-colors">
              <span>{skill.category}</span>
              <span className="text-[#D9A441]">✦ ACTIVE</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
