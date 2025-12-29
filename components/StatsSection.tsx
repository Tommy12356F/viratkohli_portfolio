
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

const chartData = [
  { year: '14', val: 1200 },
  { year: '16', val: 2595 },
  { year: '17', val: 2818 },
  { year: '18', val: 2735 },
  { year: '19', val: 2455 },
  { year: '23', val: 2048 },
];

const StatsSection: React.FC = () => {
  const [activeStat, setActiveStat] = useState(0);

  const majorStats = [
    { label: "ODI_AVG", value: "58.7", detail: "GLOBAL_LEADER", color: "#FF0000" },
    { label: "100S", value: "80", detail: "RECORD_BREAKER", color: "#FFFFFF" },
    { label: "CATCHES", value: "150+", detail: "FIELD_GENERAL", color: "#FF0000" },
    { label: "FITNESS", value: "100%", detail: "ELITE_LEVEL", color: "#FFFFFF" }
  ];

  return (
    <section id="stats" className="py-40 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-20">
           <span className="text-red-600 font-mono text-xs tracking-widest mb-2">[ DATA_VISUALIZATION_V2 ]</span>
           <h2 className="text-6xl md:text-9xl font-bold font-syncopate tracking-tighter uppercase leading-none">
             TECH<br />NIQUE<span className="text-red-600">.</span>
           </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-white/10 border border-white/10">
          {/* Left Navigation Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-white/10">
            {majorStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                onMouseEnter={() => setActiveStat(idx)}
                className={`p-10 cursor-pointer transition-all duration-500 ${activeStat === idx ? 'bg-red-600' : 'bg-black hover:bg-white/5'}`}
              >
                <span className={`text-[10px] font-mono block mb-4 ${activeStat === idx ? 'text-black' : 'text-white/30'}`}>
                  VAR_{stat.label}
                </span>
                <span className={`text-5xl font-bold font-syncopate block mb-2 ${activeStat === idx ? 'text-white' : 'text-white'}`}>
                  {stat.value}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${activeStat === idx ? 'text-black/60' : 'text-red-600'}`}>
                  {stat.detail}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Right Visualizer */}
          <div className="lg:col-span-7 bg-[#080808] p-12 relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
             </div>
             
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                   <h3 className="text-xs font-bold font-syncopate tracking-[0.4em] text-white/40 mb-2">TELEMETRY_STREAM</h3>
                   <p className="text-white/20 text-[10px] font-mono">ENCRYPTED_DATA_BLOCK_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>

                <div className="h-[250px] mt-12">
                   <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <Area 
                          type="step" 
                          dataKey="val" 
                          stroke="#ff0000" 
                          strokeWidth={2} 
                          fill="#ff0000" 
                          fillOpacity={0.1}
                          animationDuration={2000}
                        />
                        <Tooltip 
                          cursor={{ stroke: '#ff0000', strokeWidth: 1 }}
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="bg-black border border-white/20 p-4 font-mono text-[10px]">
                                   <p className="text-red-600">YEAR: {payload[0].payload.year}</p>
                                   <p>RUNS: {payload[0].value}</p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                      </AreaChart>
                   </ResponsiveContainer>
                </div>

                <div className="mt-12 flex justify-between items-end border-t border-white/10 pt-8">
                   <div className="flex gap-12">
                      <div>
                        <span className="text-[10px] text-white/30 font-mono block">PEAK_VALUE</span>
                        <span className="text-2xl font-bold font-syncopate">2818</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-white/30 font-mono block">AGG_SCORE</span>
                        <span className="text-2xl font-bold font-syncopate">ALPHA</span>
                      </div>
                   </div>
                   <button className="text-[10px] font-bold font-syncopate text-red-600 hover:text-white transition-colors tracking-widest">
                     DOWNLOAD_REPORT_PDF
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
