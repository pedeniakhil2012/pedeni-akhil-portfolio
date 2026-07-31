import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Check, Copy, Github, Linkedin, Twitter, MessageSquare } from 'lucide-react';
import { DEVELOPER_INFO } from '../../data/portfolioData';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = "akhil.dev.3d@gmail.com";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact" className="relative py-28 px-6 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 mb-4 uppercase tracking-widest">
          <Send className="w-3.5 h-3.5" />
          <span>Comm Channel</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mb-6">
          INITIATE <span className="text-gradient">TRANSMISSION</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg">
          Have a project, a 3D WebGL idea, or a full-stack position? Send a signal into space.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Left Contact Info & Copy Widget */}
        <motion.div
          className="lg:col-span-5 space-y-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Info Glass Panel */}
          <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-6">
            <h3 className="font-heading text-2xl font-bold text-white mb-2">
              Direct Contact Hub
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Open for technical consulting, 3D web development, contract work, and full-time engineering roles.
            </p>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-slate-900 border border-white/10 text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Direct Email</div>
                  <div className="text-sm font-semibold text-white">{emailAddress}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-slate-900 border border-white/10 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Location</div>
                  <div className="text-sm font-semibold text-white">{DEVELOPER_INFO.location}</div>
                </div>
              </div>
            </div>

            {/* Quick Copy Email Widget */}
            <div className="pt-4">
              <button
                onClick={handleCopyEmail}
                className="w-full py-3 px-4 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/50 flex items-center justify-between text-xs font-mono text-slate-300 transition-colors"
              >
                <span>{emailAddress}</span>
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'COPIED!' : 'COPY'}</span>
                </span>
              </button>
            </div>
          </div>

          {/* Social Links Panel */}
          <div className="glass-panel rounded-3xl p-6 border border-white/10 flex items-center justify-between">
            <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">Social Channels</span>
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
                { icon: Twitter, href: "https://twitter.com" },
                { icon: MessageSquare, href: "https://discord.com" }
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-colors"
                >
                  <item.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Glass Contact Form */}
        <motion.div
          className="lg:col-span-7 glass-panel rounded-3xl p-8 sm:p-10 border border-white/10"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-400 mx-auto flex items-center justify-center shadow-glow-cyan">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">TRANSMISSION RECEIVED!</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Thank you for reaching out. Your signal has been registered and I will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Commander Shepard"
                    className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="shepard@normandy.space"
                    className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Project Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="3D WebGL Configurator Development"
                  className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Message Signal *
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Describe your project goals, timelines, or technology requirements..."
                  className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-600 to-pink-500 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-cyan hover:scale-[1.01] transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="font-mono text-xs">TRANSMITTING SIGNAL...</span>
                ) : (
                  <>
                    <span>Send Transmission</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
