/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart, Loader2, RefreshCw, Feather } from "lucide-react";
import { processText, ImmaculateResponse } from "./services/geminiService";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<ImmaculateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRefine = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await processText(input);
      setResult(data);
    } catch (err: any) {
      setError("Oopsie! A little technical hiccup happened. Please try again! 💖");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setInput("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen px-6 py-12 md:py-16 flex flex-col items-center max-w-4xl mx-auto">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        className="text-center mb-10 space-y-4"
      >
        <div className="flex justify-center mb-4">
          <motion.div 
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 bg-white border-4 border-primary shadow-lg flex items-center justify-center rounded-[2rem] transform rotate-3"
          >
            <Heart className="w-8 h-8 text-accent fill-accent" />
          </motion.div>
        </div>
        <h1 className="text-5xl md:text-7xl display font-semibold tracking-wide text-ink drop-shadow-sm">
          Immaculate Word
        </h1>
        <p className="text-sm md:text-base font-bold text-accent tracking-wider uppercase">
          ✨ Perfecting your words with love & truth ✨
        </p>
      </motion.header>

      <main className="w-full space-y-12 pb-16">
        {/* Input Section */}
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="input-area"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              className="space-y-8"
            >
              <div className="relative group">
                <textarea
                  id="user-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type anything in any language..."
                  className="w-full h-48 md:h-64 pt-10 pb-8 px-8 bubbly-surface resize-none focus:outline-none focus:ring-4 focus:ring-accent/40 font-bold text-xl md:text-2xl text-ink leading-relaxed placeholder:text-ink/30"
                />
                <div className="absolute -top-4 -left-4 bg-white p-3 rounded-full shadow-md border-2 border-primary rotate-[-10deg]">
                  <Feather size={24} className="text-accent" />
                </div>
              </div>

              <div className="flex justify-center">
                <motion.button
                  id="refine-button"
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRefine}
                  disabled={loading || !input.trim()}
                  className="relative px-14 py-5 bubbly-button text-xl tracking-wide flex items-center gap-3 overflow-hidden"
                >
                  <span className="relative z-10 font-bold z-10">
                    {loading ? "Sprinkling magic..." : "Make it Perfect!"}
                  </span>
                  {loading ? (
                    <Loader2 className="w-6 h-6 animate-spin relative z-10" />
                  ) : (
                    <Sparkles className="w-6 h-6 relative z-10" />
                  )}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result-area"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
              className="space-y-10"
            >
              {/* Output Panes */}
              <div className="grid grid-cols-1 gap-8">
                <motion.section
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="bubbly-surface p-8 md:p-10 relative"
                >
                  <div className="absolute -top-5 left-8 bg-paper border-4 border-accent text-accent display px-6 py-2 rounded-full shadow-sm font-bold text-lg rotate-[-2deg]">
                    ✨ Perfected English
                  </div>
                  <div className="mt-4 text-2xl md:text-3xl font-bold leading-relaxed text-ink font-sans">
                    {result.correctedText}
                  </div>
                </motion.section>

                <motion.section
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="bubbly-surface p-8 md:p-10 relative bg-gradient-to-br from-white to-orange-50 border-orange-200"
                >
                  <div className="absolute -top-5 left-8 bg-white border-4 border-amber-300 text-amber-500 display px-6 py-2 rounded-full shadow-sm font-bold text-lg rotate-[2deg]">
                    🕊️ Biblical Truth
                  </div>
                  <div className="mt-4 text-xl md:text-2xl font-bold leading-relaxed text-ink/80 font-sans">
                    {result.biblicalTruth}
                  </div>
                </motion.section>
              </div>

              {/* Reset Action */}
              <div className="flex justify-center pt-8">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  id="reset-button"
                  onClick={reset}
                  className="flex items-center gap-3 font-bold text-lg text-ink/60 hover:text-accent transition-colors bg-white/50 px-8 py-4 rounded-full border-2 border-transparent hover:border-accent"
                >
                  <RefreshCw size={20} className="stroke-2" /> Start Over
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center font-bold text-rose-500 text-lg bg-white/80 py-3 rounded-full px-6 shadow-sm inline-block mx-auto"
          >
            {error}
          </motion.p>
        )}
      </main>
    </div>
  );
}

