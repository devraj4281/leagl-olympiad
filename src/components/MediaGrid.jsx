import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Newspaper, Headphones, PlayCircle, ArrowRight } from 'lucide-react';
import { useRef } from 'react';

const MediaGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section className="py-32 px-6 lg:px-24 bg-[#000] text-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto space-y-32">
        
        {/* Blogs & News Row */}
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-8">
             <div>
               <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 lowercase">
                 THE <span className="text-[var(--gold)]">DISPATCH</span>
               </h2>
               <p className="text-gray-400 text-xl font-light">Latest updates from the legal frontlines.</p>
             </div>
             <motion.button whileHover={{ x: 5 }} className="hidden sm:flex items-center gap-3 text-[var(--gold)] font-bold tracking-widest uppercase hover:text-white transition-colors">
                Read All <ArrowRight className="w-5 h-5"/>
             </motion.button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop", title: "The Future of AI in Constitutional Law", category: "Tech & Law" },
              { img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600&auto=format&fit=crop", title: "Major Torts Reform Passes Committee", category: "Legislation" },
              { img: "https://images.unsplash.com/photo-1450101499163-c8848c66cb85?q=80&w=600&auto=format&fit=crop", title: "Olympiad 2026: What Recruiters Look For", category: "Careers" },
            ].map((blog, idx) => (
               <motion.div variants={itemVariants} key={idx} className="group bg-[#111] overflow-hidden cursor-pointer border border-white/5 hover:border-[var(--gold)]/50 transition-colors duration-500 shadow-xl">
                 <div className="h-64 overflow-hidden relative">
                   <img src={blog.img} alt={blog.title} className="w-full h-full object-cover filter grayscale-[50%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" />
                   <div className="absolute top-6 left-6 bg-black text-[var(--gold)] text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 border border-[var(--gold)]/30 backdrop-blur-md">
                     {blog.category}
                   </div>
                 </div>
                 <div className="p-8 lg:p-10">
                   <h3 className="font-bold text-2xl lg:text-3xl mb-8 group-hover:text-[var(--gold)] transition-colors leading-[1.2]">{blog.title}</h3>
                   <div className="flex items-center text-sm font-bold tracking-[0.2em] uppercase text-gray-500 group-hover:text-white transition-colors">
                     Read Article <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
                   </div>
                 </div>
               </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Multimedia Row */}
        <motion.div variants={containerVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-8">
             <div>
               <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 lowercase">
                 <span className="text-[var(--gold)]">MULTIMEDIA</span> HUB
               </h2>
               <p className="text-gray-400 text-xl font-light">Webinars by leading experts & immersive podcasts.</p>
             </div>
             <motion.button whileHover={{ x: 5 }} className="hidden sm:flex items-center gap-3 text-[var(--gold)] font-bold tracking-widest uppercase hover:text-white transition-colors">
                Explore Library <ArrowRight className="w-5 h-5"/>
             </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {/* Webinar Card */}
            <motion.div variants={itemVariants} className="group bg-[#111] overflow-hidden shadow-xl flex flex-col xl:flex-row border border-white/5 hover:border-blue-500/50 transition-colors duration-500 cursor-pointer">
               <div className="xl:w-2/5 p-10 bg-gradient-to-br from-[#050505] to-[#111] border-r border-white/5 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors duration-500"></div>
                  <PlayCircle className="w-20 h-20 text-blue-500 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 relative z-10" />
               </div>
               <div className="p-10 xl:w-3/5 flex flex-col justify-center">
                 <div className="text-xs uppercase tracking-[0.2em] text-blue-500 font-bold mb-4">Webinar Event</div>
                 <h3 className="text-3xl font-bold mb-6 leading-tight group-hover:text-blue-400 transition-colors">Corporate Litigation with Vikas Gogne</h3>
                 <p className="text-base text-gray-400 mb-10 font-light leading-relaxed line-clamp-2">An exclusive session covering the lifecycle of high-stakes corporate lawsuits.</p>
                 <button className="self-start px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-blue-500 hover:text-white transition-all duration-300">
                   Watch Now
                 </button>
               </div>
            </motion.div>

            {/* Podcast Card */}
            <motion.div variants={itemVariants} className="group bg-[#111] overflow-hidden shadow-xl flex flex-col xl:flex-row border border-white/5 hover:border-[var(--gold)]/50 transition-colors duration-500 cursor-pointer">
               <div className="xl:w-2/5 p-10 bg-gradient-to-br from-[#050505] to-[#111] border-r border-white/5 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[var(--gold)]/5 group-hover:bg-[var(--gold)]/10 transition-colors duration-500"></div>
                  <Headphones className="w-20 h-20 text-[var(--gold)] opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 relative z-10" />
               </div>
               <div className="p-10 xl:w-3/5 flex flex-col justify-center">
                 <div className="text-xs uppercase tracking-[0.2em] text-[var(--gold)] font-bold mb-4">Original Podcast</div>
                 <h3 className="text-3xl font-bold mb-6 leading-tight group-hover:text-[var(--gold-light)] transition-colors">The Bridge: Conversations on Court Craft</h3>
                 <p className="text-base text-gray-400 mb-10 font-light leading-relaxed line-clamp-2">Top lawyers discussing immersive courtroom strategies and deep etiquette protocols.</p>
                 <button className="self-start px-8 py-4 bg-[var(--gold)] text-black font-bold uppercase tracking-widest text-sm hover:bg-[var(--gold-light)] transition-all duration-300">
                   Listen
                 </button>
               </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default MediaGrid;
