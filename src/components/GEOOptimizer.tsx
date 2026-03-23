import React, { useState, useEffect } from 'react';
import { Search, Sparkles, AlertCircle, BrainCircuit, Quote, Target, Zap, Loader2, Wand2, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";

interface GEOResult {
  aiVisibilityScore: number;
  citationPotential: string;
  brandSentiment: string;
  optimizationTips: string[];
  keyTakeaways: string;
  marketPosition: string;
  competitors: { name: string; seoStrength: string; geoStrength: string }[];
  sources: { title: string; uri: string }[];
}

interface OptimizedContent {
  title: string;
  description: string;
  reasoning: string;
}

export default function GEOOptimizer() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GEOResult | null>(null);
  const [optimizedContent, setOptimizedContent] = useState<OptimizedContent | null>(null);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setData(null);
    setOptimizedContent(null);

    try {
      setLoadingStep('Fetching website metadata...');
      const seoResponse = await fetch('/api/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (!seoResponse.ok) {
        throw new Error('Failed to fetch website content for analysis');
      }

      const websiteData = await seoResponse.json();

      setLoadingStep('Analyzing competitive landscape via Google Search...');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      setLoadingStep('Calculating AI visibility and sentiment...');
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Perform a comprehensive and grounded audit for this brand: ${url}.
        
        Website Metadata:
        Title: ${websiteData.title}
        Description: ${websiteData.description}
        
        Tasks:
        1. Use Google Search to identify the top 3 direct competitors in this brand's niche.
        2. Compare this brand's "Market Position" against these competitors for both traditional SEO (Search Engine Optimization) and GEO (Generative Engine Optimization/AI Visibility).
        3. Determine how often this brand is cited in AI summaries compared to its competitors.
        
        Return a JSON response with:
        - aiVisibilityScore (0-100)
        - citationPotential (Detailed string)
        - brandSentiment (Detailed string)
        - marketPosition (Summary of where they stand in the competitive landscape)
        - competitors (Array of 3 objects: { name, seoStrength, geoStrength })
        - optimizationTips (Array of 4 strings)
        - keyTakeaways (String)`,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              aiVisibilityScore: { type: Type.NUMBER },
              citationPotential: { type: Type.STRING },
              brandSentiment: { type: Type.STRING },
              marketPosition: { type: Type.STRING },
              competitors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    seoStrength: { type: Type.STRING },
                    geoStrength: { type: Type.STRING }
                  },
                  required: ["name", "seoStrength", "geoStrength"]
                }
              },
              optimizationTips: { type: Type.ARRAY, items: { type: Type.STRING } },
              keyTakeaways: { type: Type.STRING }
            },
            required: ["aiVisibilityScore", "citationPotential", "brandSentiment", "marketPosition", "competitors", "optimizationTips", "keyTakeaways"]
          }
        }
      });

      const result = JSON.parse(response.text);
      
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.map(chunk => ({
          title: chunk.web?.title || 'Source',
          uri: chunk.web?.uri || ''
        }))
        .filter(s => s.uri) || [];

      setData({ ...result, sources });
      
      // Save to history
      const history = JSON.parse(localStorage.getItem('geo_history') || '[]');
      const newEntry = { url, date: new Date().toISOString(), score: result.aiVisibilityScore };
      localStorage.setItem('geo_history', JSON.stringify([newEntry, ...history].slice(0, 5)));

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingStep('');
    }
  };

  const generateOptimized = async () => {
    if (!data) return;
    setGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Based on this GEO analysis, rewrite the website's Title and Meta Description to maximize AI visibility and citation potential.
        
        Current Analysis:
        Score: ${data.aiVisibilityScore}
        Sentiment: ${data.brandSentiment}
        Tips: ${data.optimizationTips.join(', ')}
        
        Return JSON with:
        - title (Max 60 chars)
        - description (Max 160 chars)
        - reasoning (Why these changes help AI visibility)`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              reasoning: { type: Type.STRING }
            },
            required: ["title", "description", "reasoning"]
          }
        }
      });
      setOptimizedContent(JSON.parse(response.text));
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <section className="border-b border-line pb-8">
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl font-serif italic mb-2">Generative Engine Optimization</h2>
          <p className="text-xs opacity-60 leading-relaxed uppercase tracking-wider">
            Traditional SEO is for search engines. GEO is for AI. 
            Optimize your brand to be the primary source cited in AI-generated answers.
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="flex gap-4">
          <div className="relative flex-1">
            <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-40" />
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter website URL for AI visibility analysis"
              className="w-full bg-transparent border border-line p-4 pl-12 focus:outline-none focus:ring-1 focus:ring-line transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-ink text-bg px-8 py-4 font-medium hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2 min-w-[180px] justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <BrainCircuit className="w-5 h-5" />
                Analyze GEO
              </>
            )}
          </button>
        </form>
        
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 flex items-center gap-3 text-[10px] uppercase font-bold tracking-widest opacity-50"
          >
            <div className="w-4 h-4 border-2 border-ink border-t-transparent rounded-full animate-spin"></div>
            {loadingStep}
          </motion.div>
        )}
      </section>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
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
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Score & Sentiment */}
            <div className="lg:col-span-1 space-y-6">
              <div className="border border-line p-8 text-center space-y-4">
                <label className="text-[10px] uppercase font-bold opacity-40">AI Visibility Score</label>
                <div className="relative inline-block">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="transparent"
                      className="text-line/10"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="transparent"
                      strokeDasharray={377}
                      strokeDashoffset={377 - (377 * data.aiVisibilityScore) / 100}
                      className="text-ink transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-serif italic">{data.aiVisibilityScore}</span>
                  </div>
                </div>
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">
                  {data.aiVisibilityScore > 80 ? 'Superior Visibility' : data.aiVisibilityScore > 50 ? 'Moderate Visibility' : 'Low Visibility'}
                </p>
              </div>

              <div className="border border-line p-6 space-y-4">
                <div className="flex items-center gap-2 opacity-40">
                  <Quote className="w-4 h-4" />
                  <h3 className="text-[10px] uppercase font-bold">AI Brand Sentiment</h3>
                </div>
                <p className="text-sm italic font-serif leading-relaxed">"{data.brandSentiment}"</p>
              </div>
            </div>

            {/* Citation & Tips */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-line p-6 space-y-3">
                  <div className="flex items-center gap-2 opacity-40">
                    <Target className="w-4 h-4" />
                    <h3 className="text-[10px] uppercase font-bold">Citation Potential</h3>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{data.citationPotential}</p>
                </div>
                <div className="border border-line p-6 space-y-3">
                  <div className="flex items-center gap-2 opacity-40">
                    <Zap className="w-4 h-4" />
                    <h3 className="text-[10px] uppercase font-bold">Market Position</h3>
                  </div>
                  <p className="text-xs leading-relaxed opacity-80">{data.marketPosition}</p>
                </div>
              </div>

              {/* Competitor Comparison */}
              <div className="border border-line p-8 space-y-6">
                <h3 className="font-serif italic text-lg border-b border-line pb-4">Competitive Landscape (SEO vs GEO)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px] uppercase font-bold tracking-widest">
                    <thead>
                      <tr className="opacity-40 border-b border-line">
                        <th className="py-4">Competitor</th>
                        <th className="py-4">SEO Strength</th>
                        <th className="py-4">GEO Strength</th>
                      </tr>
                    </thead>
                    <tbody className="opacity-80">
                      {data.competitors.map((comp, i) => (
                        <tr key={i} className="border-b border-line/5">
                          <td className="py-4">{comp.name}</td>
                          <td className="py-4">{comp.seoStrength}</td>
                          <td className="py-4">{comp.geoStrength}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="border border-line p-8 space-y-6">
                <h3 className="font-serif italic text-lg border-b border-line pb-4">GEO Optimization Roadmap</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {data.optimizationTips.map((tip, i) => (
                    <div key={i} className="space-y-2">
                      <span className="text-[10px] font-mono opacity-30">0{i + 1}</span>
                      <p className="text-sm leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {data.sources.length > 0 && (
                <div className="border border-line p-6 space-y-4">
                  <h3 className="text-[10px] uppercase font-bold opacity-40">Verification Sources (Grounded)</h3>
                  <div className="flex flex-wrap gap-3">
                    {data.sources.map((source, i) => (
                      <a 
                        key={i} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] border border-line px-3 py-1 hover:bg-ink hover:text-bg transition-all truncate max-w-[200px]"
                      >
                        {source.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* AI Re-writer Section */}
            <div className="border border-line p-8 space-y-8 bg-ink/5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <h3 className="font-serif italic text-2xl">AI Visibility Re-writer</h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Generate optimized meta tags to boost AI citations</p>
                </div>
                <button
                  onClick={generateOptimized}
                  disabled={generating}
                  className="flex items-center gap-2 bg-ink text-bg px-6 py-3 text-xs uppercase font-bold tracking-widest hover:opacity-90 disabled:opacity-50 transition-all"
                >
                  {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                  {generating ? 'Generating...' : 'Generate Optimized Content'}
                </button>
              </div>

              <AnimatePresence>
                {optimizedContent && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-line"
                  >
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] uppercase font-bold opacity-40">Optimized Title</label>
                          <button onClick={() => copyToClipboard(optimizedContent.title)} className="text-[10px] uppercase font-bold hover:underline flex items-center gap-1">
                            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copied ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <p className="p-4 border border-line bg-bg font-medium">{optimizedContent.title}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] uppercase font-bold opacity-40">Optimized Description</label>
                          <button onClick={() => copyToClipboard(optimizedContent.description)} className="text-[10px] uppercase font-bold hover:underline flex items-center gap-1">
                            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            {copied ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <p className="p-4 border border-line bg-bg text-sm leading-relaxed">{optimizedContent.description}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] uppercase font-bold opacity-40">AI Optimization Reasoning</label>
                      <div className="p-6 border border-line bg-bg/50 italic font-serif text-sm leading-relaxed">
                        {optimizedContent.reasoning}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
