
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
             <span className="text-5xl font-bold font-syncopate text-red-600">VK18.</span>
             <p className="text-[10px] font-mono text-white/20 tracking-widest">_GLOBAL_OPERATIONS_TERMINAL</p>
          </div>
          
          <div className="flex gap-12">
             {['LEGAL', 'PRIVACY', 'COOKIES', 'PRESS'].map(item => (
               <a key={item} href="#" className="text-[10px] font-bold text-white/40 hover:text-white transition-colors tracking-[0.2em]">{item}</a>
             ))}
          </div>
          
          <div className="text-white/20 text-[10px] font-mono uppercase tracking-widest text-center md:text-right">
            &copy; 2024 VIRAT KOHLI OFFICIAL<br />
            POWERED_BY_PASSION_AND_DATA
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
