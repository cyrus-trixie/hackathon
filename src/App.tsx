/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      // In a real app, you'd send this to your backend
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-linear-to-br from-[#e0f7fa] via-[#e1f5fe] to-[#f0f4f8] p-6 font-sans">
      <div className="max-w-2xl w-full text-center space-y-8">
        
        {/* Icon */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[#00b4db] to-[#0083b0] flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Mail className="text-white w-8 h-8" />
          </div>
        </motion.div>

        {/* Headings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-2"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#1a202c] tracking-tight">
            Something Amazing
          </h1>
          <h2 className="text-4xl md:text-6xl font-extrabold bg-linear-to-r from-[#22d3ee] to-[#0ea5e9] bg-clip-text text-transparent tracking-tight">
            Is Coming Soon
          </h2>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-slate-500 text-lg md:text-xl max-w-lg mx-auto leading-relaxed"
        >
          We're crafting an exceptional experience just for you. Join our waitlist to be the first to know when we launch.
        </motion.p>

        {/* Subscription Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-md mx-auto"
        >
          {isSubmitted ? (
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-xl border border-white/20">
              <p className="text-[#0ea5e9] font-semibold text-lg">Thanks for joining! We'll be in touch soon.</p>
            </div>
          ) : (
            <form 
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 p-2 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="px-8 py-4 bg-linear-to-r from-[#0ea5e9] to-[#22d3ee] text-white font-bold rounded-2xl hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/30 whitespace-nowrap"
              >
                Notify Me
              </button>
            </form>
          )}
        </motion.div>

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-slate-400 text-sm font-medium"
        >
          No spam, ever. Unsubscribe at any time.
        </motion.p>
      </div>
    </div>
  );
}
