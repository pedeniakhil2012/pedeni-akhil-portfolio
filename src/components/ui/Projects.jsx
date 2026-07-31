import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Layers, Sparkles, X, Rocket } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', '3D / R3F', 'Full-Stack', 'AI & Full-Stack', 'Web3 & Full-Stack'];

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category.includes(activeFilter) || p.category === activeFilter);

  return (
    <section id="projects" className="relative py-28 px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-4 uppercase tracking-widest">
          <Layers className="w-3.5 h-3.5" />
          <span>Interactive Portfolio</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mb-6">
          FEATURED <span className="text-gradient">3D & WEB PROJECTS</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Explore real-time WebGL applications, custom shaders, and full-stack software built for performance.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all border ${
              activeFilter === cat
                ? 'bg-gradient-to-r from-cyan-400 to-purple-600 border-cyan-400 text-white font-bold shadow-glow-cyan'
                : 'glass-panel border-white/10 text-slate-400 hover:text-white hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col group cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            {/* Image Preview Container */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80"></div>
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-panel border border-cyan-400/30 text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                {project.category}
              </div>

              {/* Stats Pill */}
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-[10px] font-mono text-purple-300">
                ⚡ {project.stats}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/5 text-[10px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono">
                  <span className="text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Details</span>
                    <Rocket className="w-3.5 h-3.5" />
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-slate-400 hover:text-white"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-slate-400 hover:text-cyan-400"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="glass-panel rounded-3xl max-w-2xl w-full border border-white/20 overflow-hidden shadow-2xl p-6 sm:p-8 relative"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-panel text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-panel border border-cyan-400/40 text-xs font-mono text-cyan-400">
                  {selectedProject.category}
                </div>
              </div>

              <h3 className="font-heading text-2xl font-bold text-white mb-3">
                {selectedProject.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-glow-cyan"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full glass-panel border border-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Code</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
