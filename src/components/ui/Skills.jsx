import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Boxes, Layout, Server } from 'lucide-react';
import { SKILLS } from '../../data/portfolioData';

export function Skills() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Boxes': return <Boxes className="w-5 h-5 text-cyan-400" />;
      case 'Layout': return <Layout className="w-5 h-5 text-purple-400" />;
      case 'Server': return <Server className="w-5 h-5 text-pink-400" />;
      default: return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="relative py-28 px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-4 uppercase tracking-widest">
          <Cpu className="w-3.5 h-3.5" />
          <span>Technical Stack</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mb-6">
          SKILLS & <span className="text-gradient">CAPABILITIES</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Mastering cutting-edge 3D graphics, responsive frontend frameworks, and cloud backend architectures.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {SKILLS.map((cat, idx) => (
          <motion.div
            key={idx}
            className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="p-3 rounded-2xl bg-slate-900 border border-white/10">
                  {getIcon(cat.icon)}
                </div>
                <h3 className="font-heading text-xl font-bold text-white">
                  {cat.category}
                </h3>
              </div>

              {/* Progress Item List */}
              <div className="space-y-6">
                {cat.items.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-slate-200 font-semibold">{skill.name}</span>
                      <span style={{ color: skill.color }}>{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 text-[10px] font-mono text-slate-400 tracking-wider uppercase flex items-center justify-between">
              <span>PRO PROFICIENCY</span>
              <span className="text-cyan-400">OPTIMIZED</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
