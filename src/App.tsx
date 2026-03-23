import React, { useState } from 'react';
import { Search, Layout, Info, Github, Sparkles, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SEODecoder from './components/SEODecoder';
import GEOOptimizer from './components/GEOOptimizer';
import LandingPage from './components/LandingPage';

type View = 'landing' | 'app';
type Tab = 'seo' | 'generative';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [activeTab, setActiveTab] = useState<Tab>('seo');

  if (view === 'landing') {
    return <LandingPage onStart={() => setView('app')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      {/* Header */}
      <header className="border-b border-line p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sticky top-0 bg-bg/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setView('landing')}
            className="p-2 border border-line hover:bg-ink hover:text-bg transition-all"
            title="Back to Landing"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="space-y-1">
            <h1 className="text-3xl font-serif font-bold tracking-tighter uppercase">
              Decoder <span className="italic font-light opacity-50">Utility</span>
            </h1>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40">
              SEO & GEO Intelligence Tool
            </p>
          </div>
        </div>
        
        <nav className="flex border border-line overflow-x-auto">
          <button
            onClick={() => setActiveTab('seo')}
            className={`px-6 py-3 text-xs uppercase font-bold tracking-widest transition-all whitespace-nowrap ${
              activeTab === 'seo' ? 'bg-ink text-bg' : 'hover:bg-ink/5'
            }`}
          >
            SEO Decoder
          </button>
          <button
            onClick={() => setActiveTab('generative')}
            className={`px-6 py-3 text-xs uppercase font-bold tracking-widest transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'generative' ? 'bg-ink text-bg' : 'hover:bg-ink/5'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            GEO Optimizer
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeTab === 'seo' && <SEODecoder />}
              {activeTab === 'generative' && <GEOOptimizer />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sidebar / History */}
        <aside className="lg:col-span-1 space-y-8">
          <div className="border border-line p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <h3 className="text-[10px] uppercase font-bold tracking-widest opacity-40">Recent Audits</h3>
              <button 
                onClick={() => {
                  localStorage.removeItem('geo_history');
                  window.location.reload();
                }}
                className="text-[8px] uppercase font-bold hover:underline opacity-20 hover:opacity-100"
              >
                Clear
              </button>
            </div>
            
            <div className="space-y-4">
              {(() => {
                const history = JSON.parse(localStorage.getItem('geo_history') || '[]');
                if (history.length === 0) {
                  return <p className="text-[10px] italic opacity-30">No recent audits found.</p>;
                }
                return history.map((item: any, i: number) => (
                  <div key={i} className="space-y-1 group cursor-default">
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-mono truncate max-w-[150px]">{item.url}</p>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-ink text-bg">{item.score}</span>
                    </div>
                    <p className="text-[8px] opacity-30 uppercase">{new Date(item.date).toLocaleDateString()}</p>
                  </div>
                ));
              })()}
            </div>
          </div>

          <div className="border border-line p-6 bg-ink text-bg space-y-4">
            <h3 className="text-[10px] uppercase font-bold tracking-widest opacity-40">Pro Tip</h3>
            <p className="text-xs leading-relaxed italic font-serif">
              "AI models prioritize brands with high citation potential and consistent sentiment across the web."
            </p>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="border-t border-line p-8 mt-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 opacity-40 text-[10px] uppercase font-bold tracking-widest">
          <div className="space-y-4">
            <p>Built for precision and speed.</p>
            <div className="flex gap-4">
              <span className="flex items-center gap-1"><Info className="w-3 h-3" /> v1.2.0</span>
              <span className="flex items-center gap-1"><Layout className="w-3 h-3" /> Responsive</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <p>SEO & GEO Tools:</p>
            <ul className="space-y-1 opacity-60">
              <li>• Generative Engine Optimization</li>
              <li>• Meta Tag Extraction</li>
              <li>• Heading Structure</li>
              <li>• Social Graph Preview</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
