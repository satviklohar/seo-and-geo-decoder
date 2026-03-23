import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Search, ArrowRight, BrainCircuit, Shield, Zap, Target } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-bg text-ink overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 border-b border-line overflow-hidden">
        {/* Animated Background Text */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none flex items-center justify-center">
          <span className="text-[40vw] font-serif font-bold italic whitespace-nowrap">DECODE</span>
        </div>

        <div className="absolute top-12 left-12 md:left-24">
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40">Version 1.2.0 // Intelligence Suite</span>
        </div>

        <div className="max-w-5xl space-y-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[15vw] md:text-[12vw] font-serif font-bold leading-[0.85] tracking-tighter uppercase"
          >
            Decode <br />
            <span className="italic font-light opacity-40">The Future</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col md:flex-row gap-12 items-start md:items-center"
          >
            <p className="max-w-md text-sm md:text-base leading-relaxed opacity-70 uppercase tracking-wide">
              A professional-grade utility for the modern web. Optimize for search engines, dominate generative AI, and secure your brand's digital footprint.
            </p>
            
            <button 
              onClick={onStart}
              className="group relative flex items-center gap-4 bg-ink text-bg px-10 py-6 font-bold uppercase tracking-widest hover:pr-14 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10">Enter Dashboard</span>
              <div className="absolute inset-0 bg-line/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
              <ArrowRight className="w-5 h-5 absolute right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10" />
            </button>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-12 right-12 md:right-24 text-right hidden md:block">
          <div className="flex gap-8 items-center">
            <div className="space-y-1">
              <p className="text-[10px] font-bold opacity-30 uppercase">SEO Analysis</p>
              <p className="text-xs font-mono">Deep Metadata Extraction</p>
            </div>
            <div className="w-px h-12 bg-line opacity-20"></div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold opacity-30 uppercase">GEO Optimization</p>
              <p className="text-xs font-mono">Generative AI Visibility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="border-b border-line py-6 bg-ink text-bg overflow-hidden whitespace-nowrap flex">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center text-[10px] uppercase font-bold tracking-[0.5em]"
        >
          <span>Generative Engine Optimization</span>
          <Sparkles className="w-4 h-4" />
          <span>Search Engine Intelligence</span>
          <BrainCircuit className="w-4 h-4" />
          <span>Market Positioning</span>
          <Target className="w-4 h-4" />
          <span>AI Visibility Scoring</span>
          <Zap className="w-4 h-4" />
          <span>Generative Engine Optimization</span>
          <Sparkles className="w-4 h-4" />
          <span>Search Engine Intelligence</span>
          <BrainCircuit className="w-4 h-4" />
        </motion.div>
      </div>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-line">
        <div className="p-12 md:p-24 border-b md:border-b-0 md:border-r border-line space-y-8 group hover:bg-ink hover:text-bg transition-colors duration-700">
          <div className="w-16 h-16 border border-current flex items-center justify-center">
            <Search className="w-8 h-8" />
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-serif italic">SEO Decoder</h2>
            <p className="text-sm leading-relaxed opacity-70 uppercase tracking-wider">
              Traditional search engine optimization is the foundation. Our decoder extracts critical metadata, audits heading structures, and analyzes image accessibility to ensure your site is perfectly indexed.
            </p>
            <ul className="space-y-2 text-[10px] font-bold uppercase tracking-widest opacity-50">
              <li>• Meta Tag Extraction</li>
              <li>• Heading Hierarchy Audit</li>
              <li>• Social Graph Preview</li>
              <li>• Image Alt Analysis</li>
            </ul>
          </div>
        </div>

        <div className="p-12 md:p-24 space-y-8 group hover:bg-ink hover:text-bg transition-colors duration-700">
          <div className="w-16 h-16 border border-current flex items-center justify-center">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-4">
            <h2 className="text-4xl font-serif italic">GEO Optimizer</h2>
            <p className="text-sm leading-relaxed opacity-70 uppercase tracking-wider">
              The next frontier of digital visibility. Generative Engine Optimization ensures your brand is the primary source cited by AI models like Gemini, ChatGPT, and Perplexity.
            </p>
            <ul className="space-y-2 text-[10px] font-bold uppercase tracking-widest opacity-50">
              <li>• AI Visibility Scoring</li>
              <li>• Citation Potential Audit</li>
              <li>• Brand Sentiment Analysis</li>
              <li>• AI Optimization Roadmap</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Stats / Trust Section */}
      <section className="py-24 px-6 md:px-24 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-6xl font-serif font-bold">100%</span>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Privacy Focused</span>
        </div>
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-6xl font-serif font-bold">2.5s</span>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Average Analysis Time</span>
        </div>
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-6xl font-serif font-bold">∞</span>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Unlimited Audits</span>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink text-bg py-32 px-6 text-center space-y-12">
        <h2 className="text-5xl md:text-7xl font-serif italic leading-tight">
          Ready to optimize <br /> for the AI era?
        </h2>
        <button 
          onClick={onStart}
          className="bg-bg text-ink px-12 py-6 font-bold uppercase tracking-widest hover:scale-105 transition-transform"
        >
          Get Started Now
        </button>
      </section>

      {/* Footer */}
      <footer className="p-12 border-t border-line text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30">
          © 2026 Decoder Utility // All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
