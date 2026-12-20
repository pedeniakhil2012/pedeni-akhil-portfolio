import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Check, Copy, Github, Linkedin, MessageSquare, Sparkles } from 'lucide-react';
import { FOUNDER_INFO } from '../data/portfolioData';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = "pedeni.akhil@akhiltechnologies.dev";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative py-12 sm:py-32 px-3 sm:px-6 max-w-7xl mx-auto z-10 overflow-hidden bg-black text-white"
    >
      {/* Section Label */}
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <span className="w-8 h-[1px] bg-[#D9A441]"></span>
        <span className="font-mono text-xs text-[#D9A441] uppercase tracking-[0.3em]">
          05 // INITIATE TRANSMISSION
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-start">

        {/* Left Information Column */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-2xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-none mb-5 sm:mb-6 break-words">
            LET'S CREATE <br />
            <span className="text-[#D9A441]">SOMETHING</span> <br />
            INNOVATIVE.
          </h2>

          <div className="space-y-3 sm:space-y-4 my-6 sm:my-8">
            <div className="font-heading font-bold text-lg sm:text-xl text-white">
              {FOUNDER_INFO.name}
            </div>
            <div className="font-mono text-xs text-[#D9A441] uppercase tracking-widest">
              {FOUNDER_INFO.brand}
            </div>
            <p className="text-xs text-[#A0A0A0] leading-relaxed max-w-sm">
              Exploring AI development, web technologies, and software products. Open for collaborations, freelance projects, and tech opportunities.
            </p>
          </div>

          {/* Quick Copy Email Widget */}
          <div className="mb-6 sm:mb-8">
            <button
              onClick={handleCopyEmail}
              className="w-full py-3 sm:py-3.5 px-4 sm:px-5 rounded-2xl bg-[#1C1C1C] border border-[#D9A441]/30 hover:border-[#D9A441] flex items-center justify-between text-xs font-mono text-[#A0A0A0] transition-colors group"
            >
              <span className="group-hover:text-white transition-colors truncate mr-2">{emailAddress}</span>
              <span className="flex items-center gap-1.5 text-[#D9A441] font-bold flex-shrink-0">
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'COPIED!' : 'COPY'}</span>
              </span>
            </button>
          </div>

          {/* Social Channels */}
          <div>
            <span className="font-mono text-[10px] text-[#A0A0A0] uppercase tracking-widest block mb-3">
              CONNECT VIA SOCIALS
            </span>
            <div className="flex items-center gap-3">
              {[
                { icon: Github, label: "GitHub", href: "https://github.com/pedeniakhil2012" },
                { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
                { icon: Mail, label: "Email", href: `mailto:${emailAddress}` }
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 sm:p-3.5 rounded-2xl bg-[#1C1C1C] border border-[#D9A441]/20 text-[#A0A0A0] hover:text-[#D9A441] hover:border-[#D9A441] transition-colors"
                  title={item.label}
                >
                  <item.icon className="w-4 sm:w-5 h-4 sm:h-5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.div
          className="lg:col-span-7 gold-card rounded-3xl p-6 sm:p-12"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {submitted ? (
            <div className="py-12 sm:py-16 text-center space-y-4">
              <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-[#D9A441]/20 border border-[#D9A441] text-[#D9A441] mx-auto flex items-center justify-center">
                <Check className="w-7 sm:w-8 h-7 sm:h-8" />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white uppercase">MESSAGE TRANSMITTED!</h3>
              <p className="text-xs text-[#A0A0A0] max-w-sm mx-auto font-mono">
                Thank you, Pedeni Akhil will review your inquiry and get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs font-mono text-[#A0A0A0] uppercase tracking-widest mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#111111] border border-[#D9A441]/20 focus:border-[#D9A441] text-sm text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#A0A0A0] uppercase tracking-widest mb-2">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#111111] border border-[#D9A441]/20 focus:border-[#D9A441] text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#A0A0A0] uppercase tracking-widest mb-2">
                  Project Message *
                </label>
                <textarea
                  rows="5"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, idea, or inquiry..."
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#111111] border border-[#D9A441]/20 focus:border-[#D9A441] text-sm text-white outline-none resize-none transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 sm:py-4 rounded-xl bg-[#D9A441] text-black font-heading font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(217,164,65,0.4)] hover:bg-[#E5B85C] transition-all"
              >
                <span>Transmit Signal</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </motion.section>
  );
}
