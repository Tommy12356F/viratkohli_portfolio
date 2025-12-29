import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FanSection: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);

    // Simulated "AI-like" delay (keeps UX + animations intact)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setAnswer(
      'Greatness is never given — it is earned every single day through discipline, belief, and relentless hard work.'
    );

    setLoading(false);
  };

  return (
    <section
      id="fans"
      className="py-40 bg-black border-t border-white/5 relative overflow-hidden"
    >
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.02] pointer-events-none">
        <span className="text-[40vw] font-bold font-syncopate absolute -top-40 -right-40">
          18
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col mb-24">
          <span className="text-red-600 font-mono text-xs tracking-[0.5em] mb-4">
            NEURAL_INTERFACE_ACTIVE
          </span>
          <h2 className="text-6xl md:text-[140px] font-bold font-syncopate tracking-tighter leading-none text-outline hover:text-white transition-all">
            TALK_TO
            <br />
            VK_AI<span className="text-red-600">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Input Area */}
          <div className="lg:col-span-8">
            <form onSubmit={handleAsk} className="relative mb-20">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  TRANSMISSION_READY_FOR_QUERY
                </span>
              </div>

              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask the legend anything..."
                className="w-full bg-transparent border-b-2 border-white/5 py-10 text-3xl md:text-6xl font-syncopate font-bold placeholder:text-white/5 focus:outline-none focus:border-red-600 transition-all uppercase tracking-tighter"
              />

              <button
                type="submit"
                disabled={loading}
                className="absolute right-0 bottom-10 group"
              >
                {loading ? (
                  <span className="text-[10px] font-bold font-syncopate animate-pulse text-red-600">
                    ENCRYPTING...
                  </span>
                ) : (
                  <div className="flex items-center gap-4 text-red-600 group-hover:text-white transition-colors">
                    <span className="text-[10px] font-bold font-syncopate tracking-[0.3em]">
                      INITIATE
                    </span>
                    <svg
                      className="w-10 h-10 transform group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                )}
              </button>
            </form>

            <AnimatePresence>
              {answer && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="bg-white/[0.02] border border-white/10 p-12 backdrop-blur-md relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <span className="text-8xl font-bold font-syncopate">
                      VK
                    </span>
                  </div>

                  <p className="text-2xl md:text-4xl font-light leading-relaxed text-white/90 font-syncopate tracking-tighter uppercase italic">
                    "{answer}"
                  </p>

                  <div className="mt-12 flex items-center gap-6">
                    <div className="h-[1px] w-20 bg-red-600" />
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-[0.5em]">
                      RESPONSE_SOURCE: VK_PROTOCOL_18
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Side Module */}
          <div className="lg:col-span-4 space-y-8">
            <div className="border border-white/10 p-10 bg-white/[0.01]">
              <h3 className="text-lg font-bold font-syncopate mb-6 border-b border-white/5 pb-4">
                SUBSCRIBE_VK18
              </h3>
              <p className="text-[10px] text-white/30 uppercase tracking-widest leading-loose mb-10">
                Receive direct tactical updates, training logs, and exclusive
                match-day philosophy notes.
              </p>

              <input
                type="email"
                placeholder="EMAIL_ADDRESS"
                className="w-full bg-white/5 border border-white/10 p-4 text-[10px] font-mono mb-4 focus:outline-none focus:border-red-600"
              />

              <button className="w-full bg-red-600 text-black font-bold p-5 text-[10px] font-syncopate tracking-[0.4em] hover:bg-white transition-all">
                SYNC_MEMBERSHIP
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {['INSTAGRAM', 'TWITTER', 'FACEBOOK', 'YOUTUBE'].map((s) => (
                <div
                  key={s}
                  className="border border-white/5 p-4 flex items-center justify-center group cursor-pointer hover:bg-white hover:text-black transition-all"
                >
                  <span className="text-[8px] font-bold font-syncopate tracking-widest">
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FanSection;
