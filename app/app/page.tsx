"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Code, Cpu, Globe, Rocket, Zap } from "lucide-react";

export default function BusinessProfile() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      
      <!-- Navigasi ala Framer (Floating Nav) -->
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/5 backdrop-blur-lg border border-white/10 px-6 py-3 rounded-full flex items-center gap-8">
        <a href="#" className="text-sm font-medium hover:text-blue-400 transition">Home</a>
        <a href="#services" class="text-sm font-medium hover:text-blue-400 transition">Services</a>
        <a href="#work" class="text-sm font-medium hover:text-blue-400 transition">Work</a>
        <button className="bg-blue-600 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-500 transition">Hire Us</button>
      </nav>

      <!-- Hero Section -->
      <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center">
        <motion.div {...fadeIn} className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1 rounded-full text-blue-400 text-xs font-bold mb-6 tracking-widest uppercase">
          <Zap size={14} /> Digital Transformation 2026
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-8xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
          DIGITAL <br /> EVOLUTION.
        </motion.h1>

        <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="max-w-xl text-gray-400 text-lg md:text-xl mb-10">
          Kami membantu brand Anda menonjol di ruang digital dengan teknologi mutakhir dan desain yang emosional.
        </motion.p>
      </section>

      <!-- Bento Grid Services (Inspirasi Framer/Webflow) -->
      <section id="services" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card Besar */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/5 flex flex-col justify-between min-h-[300px]">
            <div className="bg-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <Code className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Web Development</h3>
              <p className="text-gray-400">Membangun ekosistem Next.js yang scalable, SEO-friendly, dan secepat kilat.</p>
            </div>
          </motion.div>

          {/* Card Kecil 1 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-[#111] border border-white/5 flex flex-col items-center justify-center text-center">
            <div className="text-blue-500 mb-4"><Cpu size={40} /></div>
            <h3 className="text-xl font-bold">AI Integration</h3>
          </motion.div>

          {/* Card Kecil 2 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-[#111] border border-white/5 flex flex-col items-center justify-center text-center">
            <div className="text-purple-500 mb-4"><Globe size={40} /></div>
            <h3 className="text-xl font-bold">Global SEO</h3>
          </motion.div>

          {/* Card Besar Lagi */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-tr from-blue-900/20 to-black border border-white/5 flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-bold">Creative Strategy</h3>
              <p className="text-gray-400">Data-driven marketing untuk pertumbuhan nyata.</p>
            </div>
            <ArrowUpRight className="text-gray-600" />
          </motion.div>
        </div>
      </section>

      <!-- Footer ala Carrd (Minimalis) -->
      <footer className="py-10 border-t border-white/5 text-center">
        <p className="text-gray-600 text-sm">© 2026 DigiPulse Studio. Built with Next.js & Passion.</p>
      </footer>
    </div>
  );
}
