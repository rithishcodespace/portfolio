import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { messagesApi } from '../services/api';
import LenisButton from './LenisButton';

const Contact = () => {
  const { headingCommand, email, phone, location, github, linkedin } =
    portfolioData.contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await messagesApi.postMessage(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Left Editorial Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] block mb-2">
              $ {headingCommand}
            </span>
            <h2 className="font-display text-5xl sm:text-7xl text-slate-100 leading-[0.9]">
              LET&apos;S <span className="text-[#00ff9d]">CONNECT</span>
            </h2>
          </div>

          <p className="font-mono text-sm text-slate-300 leading-relaxed max-w-md">
            Open to backend engineering roles, distributed systems projects, and AI infrastructure collaborations.
          </p>

          <div className="space-y-3 pt-4 border-t border-[#00ff9d]/20 font-mono text-xs sm:text-sm text-slate-300">
            <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-[#00ff9d] transition-colors">
              <Mail className="w-4 h-4 text-[#00ff9d]" />
              <span>{email}</span>
            </a>
            <a href={`tel:${phone}`} className="flex items-center gap-3 hover:text-[#00ff9d] transition-colors">
              <Phone className="w-4 h-4 text-[#00ff9d]" />
              <span>{phone}</span>
            </a>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#00ff9d]" />
              <span>{location}</span>
            </div>
            <div className="flex flex-wrap gap-4 pt-3 text-[#00e5ff]">
              <a
                href={`https://${github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:underline"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`https://${linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:underline"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Minimalist Terminal Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:col-start-7 bg-[#0c1618]/90 border border-[#00ff9d]/25 rounded-2xl p-6 sm:p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4 font-mono">
            <input
              type="text"
              required
              placeholder="$ NAME='your_name'"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#070e10] border border-slate-800 focus:border-[#00ff9d] focus:outline-none text-[#00ff9d] text-sm px-4 py-3.5 rounded-xl placeholder-slate-500 transition-colors"
            />
            <input
              type="email"
              required
              placeholder="$ EMAIL='address@domain.com'"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#070e10] border border-slate-800 focus:border-[#00ff9d] focus:outline-none text-[#00ff9d] text-sm px-4 py-3.5 rounded-xl placeholder-slate-500 transition-colors"
            />
            <input
              type="text"
              required
              placeholder="$ SUBJECT='project_inquiry'"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full bg-[#070e10] border border-slate-800 focus:border-[#00ff9d] focus:outline-none text-[#00ff9d] text-sm px-4 py-3.5 rounded-xl placeholder-slate-500 transition-colors"
            />
            <textarea
              required
              rows={4}
              placeholder="$ MESSAGE='Hi Rithish, I would like to discuss...'"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-[#070e10] border border-slate-800 focus:border-[#00ff9d] focus:outline-none text-[#00ff9d] text-sm px-4 py-3.5 rounded-xl placeholder-slate-500 transition-colors resize-none"
            />

            <div className="pt-2">
              <LenisButton
                type="submit"
                disabled={isSubmitting}
                icon={<Send className="w-4 h-4" />}
                label={isSubmitting ? 'TRANSMITTING...' : './SEND_MESSAGE.SH'}
                variant="primary"
                className="w-full sm:w-auto"
              />
            </div>

            {errorMsg && (
              <div className="p-3.5 bg-red-950/40 border border-red-500 text-red-300 text-sm rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>[ERROR] {errorMsg}</span>
              </div>
            )}

            {submitted && (
              <div className="p-3.5 bg-[#00ff9d]/10 border border-[#00ff9d] text-[#00ff9d] text-sm rounded-xl">
                [SUCCESS] Message transmitted successfully to contact server!
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
