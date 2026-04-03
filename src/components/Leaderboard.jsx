import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Medal, Crown } from 'lucide-react';
import { useRef } from 'react';

const Leaderboard = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const topColleges = [
    {
      id: 1,
      name: "National Law School of India University",
      score: 9850,
      participants: 124,
      rank: 1,
      accent: "var(--gold)",
      Icon: Crown
    },
    {
      id: 2,
      name: "National Law University, Delhi",
      score: 9420,
      participants: 98,
      rank: 2,
      accent: "var(--silver)",
      Icon: Trophy
    },
    {
      id: 3,
      name: "NALSAR University of Law",
      score: 8900,
      participants: 110,
      rank: 3,
      accent: "var(--bronze)",
      Icon: Medal
    }
  ];

  const others = [
    { id: 4, name: "West Bengal National University of Juridical Sciences", score: 8400, participants: 85, rank: 4 },
    { id: 5, name: "Symbiosis Law School", score: 7950, participants: 72, rank: 5 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-32 px-6 lg:px-24 bg-[#fff] dark:bg-[#050505] text-black dark:text-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">
        
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-8 lowercase">THE <span className="text-[var(--gold)]">ARENA</span> STANDINGS</h2>
          <p className="text-gray-500 max-w-3xl mx-auto text-xl lg:text-2xl font-light">
            Real-time collegiate performance. Forged in rigor, proven in the rankings.
          </p>
        </motion.div>

        {/* Top 3 Podium Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {[topColleges[1], topColleges[0], topColleges[2]].map((college) => (
             <motion.div 
                variants={itemVariants}
                key={college.id} 
                className={`group relative flex flex-col items-center justify-between p-10 bg-[#fafafa] dark:bg-[#111] overflow-hidden cursor-pointer ${college.rank === 1 ? 'md:-mt-12 mb-12 shadow-2xl scale-[1.02] z-10' : ''}`}
             >
               {/* Hover Accent Line */}
               <div className="absolute top-0 left-0 right-0 h-2 transition-all duration-500 group-hover:h-full opacity-10" style={{ backgroundColor: college.accent }}></div>
               <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: college.accent }}></div>
               
               <div className="relative z-10 flex flex-col items-center h-full w-full">
                 <div className="flex items-center justify-center w-20 h-20 bg-white dark:bg-black rounded-sm mb-8 shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" style={{ color: college.accent }}>
                   <college.Icon className="w-10 h-10" />
                 </div>
                 
                 <h3 className="text-2xl font-bold text-center mb-8 h-20 leading-tight tracking-tight group-hover:text-[var(--gold)] transition-colors duration-300">{college.name}</h3>
                 
                 <div className="w-full bg-white dark:bg-black p-6 mt-auto border border-gray-100 dark:border-white/5 group-hover:border-transparent transition-colors">
                   <div className="text-5xl font-black mb-2 tracking-tighter" style={{ color: college.accent }}>{college.score.toLocaleString()}</div>
                   <div className="text-sm text-gray-500 uppercase tracking-[0.2em] font-bold">Points</div>
                 </div>
                 
                 <div className="flex justify-between w-full mt-8 px-2 text-sm text-gray-600 dark:text-gray-400 font-bold tracking-wide uppercase">
                   <span>Rank #{college.rank}</span>
                   <span>{college.participants} Active</span>
                 </div>
               </div>
             </motion.div>
          ))}
        </motion.div>

        {/* Runner-ups List */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={isInView ? { opacity: 1 } : { opacity: 0 }} 
          transition={{ delay: 0.8, duration: 0.8 }}
          className="w-full max-w-5xl bg-[#fafafa] dark:bg-[#111] border border-gray-100 dark:border-white/5"
        >
          {others.map((college, idx) => (
            <div key={college.id} className={`group flex items-center justify-between p-8 md:p-10 ${idx !== others.length - 1 ? 'border-b border-gray-200 dark:border-white/5' : ''} hover:bg-white dark:hover:bg-[#1a1a1a] transition-all duration-300 cursor-pointer`}>
              <div className="flex items-center gap-8 md:gap-12">
                <span className="text-3xl font-black text-gray-300 dark:text-gray-600 group-hover:text-[var(--gold)] transition-colors">{college.rank}</span>
                <span className="font-bold text-xl md:text-2xl tracking-tight group-hover:text-[var(--gold)] transition-colors">{college.name}</span>
              </div>
              <div className="flex items-center gap-12 text-sm">
                 <div className="hidden md:block text-gray-500 font-semibold tracking-wide uppercase">{college.participants} Participants</div>
                 <div className="font-black text-3xl tracking-tighter">{college.score.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </motion.div>
        
        <motion.button 
          whileHover={{ x: 10 }}
          className="mt-16 text-[var(--gold)] font-bold tracking-[0.2em] uppercase hover:text-black dark:hover:text-white transition-colors"
        >
          View Global Standings &rarr;
        </motion.button>
      </div>
    </section>
  );
};

export default Leaderboard;
