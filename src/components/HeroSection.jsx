import React from 'react';
import { motion } from 'framer-motion';
import { Gavel, Award, Shield } from 'lucide-react';
import heroCourtroom from '../assets/hero-courtroom.png';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col lg:flex-row bg-[#000] text-white overflow-hidden pt-24">
      {/* Abstract Background blob */}
      <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-[var(--gold)]/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      {/* Left Text Content */}
      <motion.div 
        className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-24 z-10 py-32 lg:py-0 relative"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-5 py-2 rounded-full w-max mb-10">
          <Gavel className="w-5 h-5 text-[var(--gold)]" />
          <span className="text-sm font-bold tracking-[0.2em] uppercase text-gray-300">Bridge Knowledge</span>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.05] mb-8">
          MASTER<br />
          THE LAW.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-[var(--gold)] to-[var(--gold-light)]">EXCEL IN THE ARENA.</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl lg:text-3xl text-gray-400 leading-relaxed font-light mb-12 max-w-2xl">
          The ultimate platform bridging rigorous academics with real-world exposure. Challenge your intellect and connect with legal titans.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
          <button className="group px-10 py-5 bg-[var(--gold)] text-white font-black text-lg tracking-wider rounded-none relative overflow-hidden transition-all duration-300">
            <span className="relative z-10">JOIN THE ARENA</span>
            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            <span className="absolute inset-0 z-10 text-[var(--gold)] flex items-center justify-center translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out">JOIN THE ARENA</span>
          </button>
          
          <button className="group px-10 py-5 bg-transparent text-white border-2 border-white/20 font-bold text-lg tracking-wider hover:border-[var(--gold)] transition-colors duration-300 inline-flex items-center">
            VIEW RANKINGS 
            <Award className="ml-3 w-6 h-6 text-[var(--gold)] group-hover:scale-110 transition-transform duration-300" />
          </button>
        </motion.div>

        {/* Features Minimal */}
        <motion.div variants={itemVariants} className="mt-24 pt-8 border-t border-white/10 flex flex-wrap gap-12 whitespace-nowrap">
           <div className="flex items-center gap-4 group cursor-pointer">
             <div className="w-12 h-12 flex items-center justify-center bg-white/5 group-hover:bg-[var(--gold)]/20 rounded-full transition-colors"><Shield className="w-6 h-6 text-gray-300 group-hover:text-[var(--gold)] transition-colors"/></div>
             <div>
               <p className="font-bold text-lg tracking-wide text-white">Verified Institutions</p>
               <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">100+ Colleges</p>
             </div>
           </div>
           <div className="flex items-center gap-4 group cursor-pointer">
             <div className="w-12 h-12 flex items-center justify-center bg-white/5 group-hover:bg-[var(--gold)]/20 rounded-full transition-colors"><Award className="w-6 h-6 text-gray-300 group-hover:text-[var(--gold)] transition-colors"/></div>
             <div>
               <p className="font-bold text-lg tracking-wide text-white">Elite Competitions</p>
               <p className="text-sm font-medium text-[var(--gold)] uppercase tracking-widest">$500k+ Prize Pool</p>
             </div>
           </div>
        </motion.div>
      </motion.div>

      {/* Right Image Content with subtle zoom animation */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="flex-1 relative min-h-[60vh] lg:min-h-screen"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#000] via-[#000]/80 to-transparent w-full md:w-48 z-10 hidden lg:block"></div>
        <img 
          src={heroCourtroom} 
          alt="Modern sleek courtroom" 
          className="w-full h-full object-cover object-center absolute inset-0 filter contrast-125 saturate-50 grayscale-[20%]" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-transparent to-transparent z-10 lg:hidden h-40 bottom-0 top-auto"></div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
