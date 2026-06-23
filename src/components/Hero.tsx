import React from 'react';
import { motion } from 'motion/react';
import { Shield, ArrowRight, CornerDownRight, Leaf, Waves, Sun } from 'lucide-react';

interface HeroProps {
  onExploreCatalog: () => void;
  onOpenQuote: () => void;
}

export default function Hero({ onExploreCatalog, onOpenQuote }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 sm:py-24" id="inicio">
      
      {/* Background Video with beautiful Venezuelan farm hills with rich nature gradients overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-102 opacity-50"
        >
          <source src="https://firebasestorage.googleapis.com/v0/b/equipazoapp.firebasestorage.app/o/vertical.mp4?alt=media" type="video/mp4" />
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1800"
            alt="Campos de Labranza y Naturaleza Agrícola"
            className="w-full h-full object-cover object-center scale-102 filter saturate-110 contrast-105 opacity-55"
            referrerPolicy="no-referrer"
          />
        </video>
        {/* Dynamic nature gradients representing 40% Green and 30% Blue ratios */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/95 via-sky-950/80 to-emerald-900/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-emerald-950/90" />
        
        {/* Subtle agricultural grid pattern representing sowing furrows */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,204,0,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,204,0,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white" id="hero-content-wrapper">
        <div className="space-y-8 flex flex-col items-center" id="hero-main-container">
          
          {/* Nature badge styled with Caterpillar Yellow highlights & Forest Green gradients */}
          <motion.div
            initial={{ opacity: 0, y: -40, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-900/80 to-sky-900/80 border border-[#FFCC00] rounded-full px-4 py-2 backdrop-blur-lg shadow-lg shadow-[#FFCC00]/10"
          >
            <Leaf className="w-4 h-4 text-[#FFCC00] animate-bounce" />
            <span className="text-[11px] font-sans tracking-wide font-extrabold uppercase text-[#FFCC00]">
              PRESENCIA GARANTIZADA • 100% CAMPO VENEZOLANO
            </span>
          </motion.div>

          {/* Heading with Poppins, natural color gradient & Caterpillar yellow highlighted words */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-sans font-black tracking-tight leading-[1.1] max-w-4xl"
          >
            Más de 100 años fabricando <span className="bg-gradient-to-r from-[#FFCC00] to-amber-300 bg-clip-text text-transparent underline decoration-[#FFCC00]/40">maquinaria confiable</span> para hacer rendir la tierra.
          </motion.h1>

          {/* Subtext with nature-evoking rich phrasing */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 50, delay: 0.35 }}
            className="text-base sm:text-lg lg:text-xl text-slate-100 leading-relaxed max-w-3xl font-medium drop-shadow-md font-sans"
          >
            Trabajamos con devoción junto al productor de Portuguesa, Barinas y Guárico. Nos unimos al sudor de la zafra ofreciendo maquinaria pesada con <span className="text-[#FFCC00] font-semibold">ingeniería de alto torque</span> que sobrelleva la dureza del suelo llanero y aprovecha cada gota del ciclo húmedo venezolano.
          </motion.p>

          {/* Action Buttons: Green gradient, yellow highlight, no finance plans button */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center w-full max-w-md pt-4"
          >
            <button
              onClick={onExploreCatalog}
              className="bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white border-2 border-[#FFCC00] hover:border-[#FFCC00] hover:shadow-[0_0_20px_rgba(255,204,0,0.5)] px-10 py-4.5 rounded-full text-sm font-black uppercase tracking-wider font-sans transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center space-x-3 cursor-pointer w-full sm:w-auto"
            >
              <span>Ver Catálogo de Maquinaria</span>
              <ArrowRight className="w-5 h-5 text-[#FFCC00]" />
            </button>
          </motion.div>

          {/* Sowing cycle info with Caterpillar Yellow indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-slate-300 font-sans font-bold" id="hero-subinfo">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFCC00] animate-ping" />
              <span>Pre-ordena ahora y obtén tu descuento</span>
            </div>
            <div className="hidden sm:inline text-slate-500">•</div>
            <div className="flex items-center space-x-1.5">
              <Waves className="w-4 h-4 text-[#FFCC00]" />
              <span>Soporte a productores y ganaderos</span>
            </div>
            <div className="hidden sm:inline text-slate-500">•</div>
            <div className="flex items-center space-x-1.5">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Tierras de Venezuela</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative grass/nature gradient mask at bottom to blend with catalog section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-emerald-950 to-transparent pointer-events-none" />
    </section>
  );
}
