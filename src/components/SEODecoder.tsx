import React, { useState } from 'react';
import { Search, Globe, AlertCircle, CheckCircle2, Image as ImageIcon, Type, Link as LinkIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SEOMetadata {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  ogType: string;
  twitterCard: string;
  canonical: string;
  headings: {
    h1: string[];
    h2: string[];
  };
}

export default function SEODecoder() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SEOMetadata | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await fetch('/api/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to analyze URL');
      }

      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="border-b border-line pb-8">
        <form onSubmit={handleAnalyze} className="flex gap-4">
          <div className="relative flex-1">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter website URL (e.g. google.com)"
              className="w-full bg-transparent border border-line p-4 pl-12 focus:outline-none focus:ring-1 focus:ring-line transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-ink text-bg px-8 py-4 font-medium hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2"
          >
            {loading ? 'Analyzing...' : (
              <>
                <Search className="w-5 h-5" />
                Analyze
              </>
            )}
          </button>
        </form>
      </section>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 border border-red-500/50 bg-red-500/10 text-red-700 flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </motion.div>
        )}

        {data && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Basic Info */}
            <div className="space-y-6">
              <div className="border border-line p-6 space-y-4">
                <h3 className="font-serif italic text-sm uppercase tracking-wider opacity-50">Meta Information</h3>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold opacity-40">Title Tag</label>
                  <p className="font-medium text-lg">{data.title || <span className="text-red-500 italic">Missing Title</span>}</p>
                  <div className="flex items-center gap-2 text-xs opacity-60">
                    <span className={data.title.length > 60 ? 'text-orange-600' : 'text-green-600'}>
                      {data.title.length} characters
                    </span>
                    <span>• Recommended: 50-60</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold opacity-40">Meta Description</label>
                  <p className="text-sm leading-relaxed">{data.description || <span className="text-red-500 italic">Missing Description</span>}</p>
                  <div className="flex items-center gap-2 text-xs opacity-60">
                    <span className={data.description.length > 160 ? 'text-orange-600' : 'text-green-600'}>
                      {data.description.length} characters
                    </span>
                    <span>• Recommended: 150-160</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold opacity-40">Canonical URL</label>
                  <div className="flex items-center gap-2 text-xs font-mono break-all">
                    <LinkIcon className="w-3 h-3 flex-shrink-0" />
                    {data.canonical || 'Not set'}
                  </div>
                </div>
              </div>

              <div className="border border-line p-6 space-y-4">
                <h3 className="font-serif italic text-sm uppercase tracking-wider opacity-50">Heading Structure</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold opacity-40 block mb-2">H1 Tags ({data.headings.h1.length})</label>
                    {data.headings.h1.length === 0 ? (
                      <p className="text-xs text-red-500 italic">No H1 tags found. Critical for SEO.</p>
                    ) : (
                      <ul className="space-y-1">
                        {data.headings.h1.map((h, i) => (
                          <li key={i} className="text-sm border-l-2 border-line pl-3 py-1">{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold opacity-40 block mb-2">H2 Tags ({data.headings.h2.length})</label>
                    <ul className="space-y-1 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                      {data.headings.h2.map((h, i) => (
                        <li key={i} className="text-xs opacity-80 border-l border-line/30 pl-3 py-1">{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Visuals & Social */}
            <div className="space-y-6">
              <div className="border border-line p-6 space-y-4">
                <h3 className="font-serif italic text-sm uppercase tracking-wider opacity-50">Social & OG Data</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">OG Type</label>
                    <p className="text-xs font-mono">{data.ogType || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Twitter Card</label>
                    <p className="text-xs font-mono">{data.twitterCard || 'N/A'}</p>
                  </div>
                </div>
                {data.ogImage && (
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold opacity-40">OG Image Preview</label>
                    <img src={data.ogImage} alt="OG Preview" className="w-full aspect-video object-cover border border-line" referrerPolicy="no-referrer" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
