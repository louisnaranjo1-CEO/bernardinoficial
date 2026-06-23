import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Machine } from '../types';
import { MACHINERY_DATA } from '../data/machineryData';
import { 
  Search,
  ArrowLeft,
  Maximize2, 
  Fuel, 
  Sparkles, 
  Wrench, 
  ChevronRight, 
  Info,
  Clock,
  Tag,
  Sprout,
  ArrowRight,
  Eye,
  SlidersHorizontal,
  Flame,
  Award,
  ShieldCheck
} from 'lucide-react';

interface CatalogProps {
  onOpenQuote: (machineId: string) => void;
}

export default function MachineryCatalog({ onOpenQuote }: CatalogProps) {
  const [viewMode, setViewMode] = useState<'highlight' | 'full'>('highlight');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [calcHectares, setCalcHectares] = useState<number>(120);

  // Filter machines based on category + robust search bar
  const filteredMachines = MACHINERY_DATA.filter(m => {
    const matchesCategory = activeCategory === 'all' || m.category === activeCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.specs && Object.values(m.specs).some(specValue => specValue.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { label: '🚜 Todos los Equipos', id: 'all', count: MACHINERY_DATA.length },
    { label: '💧 Pulverizadoras', id: 'pulverizadoras', count: MACHINERY_DATA.filter(m => m.category === 'pulverizadoras').length },
    { label: '🌱 Fertilizadoras', id: 'fertilizadoras', count: MACHINERY_DATA.filter(m => m.category === 'fertilizadoras').length },
    { label: '🌾 Segadoras de Pastos', id: 'segadoras', count: MACHINERY_DATA.filter(m => m.category === 'segadoras').length },
    { label: '🍂 Línea de Forrajes', id: 'forrajes', count: MACHINERY_DATA.filter(m => m.category === 'forrajes').length },
    { label: '🌽 Procesadoras ABA', id: 'procesadoras', count: MACHINERY_DATA.filter(m => m.category === 'procesadoras').length },
    { label: '⛰️ Rastras y Terreno', id: 'rastras', count: MACHINERY_DATA.filter(m => m.category === 'rastras').length }
  ];

  // Specific high-impact spotlight products for the landing screen
  const highlightProducts = MACHINERY_DATA.filter(m => 
    m.id === 'pulve_ibis_premium' || 
    m.id === 'fert_omega_autopropulsada' || 
    m.id === 'procesadoras_aba'
  );

  // Environmental estimator
  const calculateEnvironmentalMetrics = (name: string, hectares: number) => {
    const averageDays = Math.max(1, Math.round(hectares * 0.15));
    const estimatedLiters = Math.round(hectares * 8.5);
    const fertilizerSavingKg = Math.round(hectares * 12);
    return {
      days: averageDays,
      liters: estimatedLiters,
      savedKg: fertilizerSavingKg
    };
  };

  const handleEnterFullCatalog = (categoryToSelect: string = 'all') => {
    setActiveCategory(categoryToSelect);
    setViewMode('full');
    // Scroll smoothly to top of the machinery section
    setTimeout(() => {
      document.getElementById('maquinaria')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section className="py-10 xs:py-16 sm:py-24 relative overflow-hidden bg-gradient-to-b from-slate-950 via-[#0a1b2e] to-slate-950 border-t border-emerald-800" id="maquinaria">
      
      {/* Soil lines decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,120,87,0.3)_0%,rgba(15,23,42,0.98)_80%)]" />
        <div className="absolute inset-0 opacity-10 agri-soil-grain" />
      </div>

      <div className="max-w-7xl mx-auto px-1.5 xs:px-4 sm:px-6 lg:px-8 relative z-10" id="catalog-container">
        
        {/* VIEW 1: LANDING INTERACTIVE SPOTLIGHT PREVIEW */}
        {viewMode === 'highlight' ? (
          <motion.div
            key="highlight-view"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', stiffness: 60, damping: 15 }}
            className="space-y-16"
          >
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4" id="catalog-header-text">
              <span className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-sans font-extrabold tracking-widest text-[#FFCC00] uppercase bg-[#FFCC00]/10 border border-[#FFCC00]/25">
                <Sprout className="w-3.5 h-3.5 text-[#FFCC00] animate-bounce" />
                <span>TECNOLOGÍA DE VANGUARDIA</span>
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-white leading-tight">
                Equipos de Campo Destacados
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Diseñados específicamente para superar las condiciones climáticas y estructurales del suelo venezolano. Presione cualquiera para abrir el catálogo interactivo completo.
              </p>
            </div>

            {/* Asymmetrical High-Impact Spotlight Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {highlightProducts.map((machine, index) => (
                <motion.div
                  key={machine.id}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 50, damping: 12, delay: index * 0.1 }}
                  className="bg-slate-900/40 border border-emerald-900/30 hover:border-[#FFCC00]/50 rounded-3xl overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(255,204,0,0.15)] transition-all flex flex-col group relative cursor-pointer"
                  onClick={() => handleEnterFullCatalog(machine.category)}
                >
                  <div className="absolute top-4 right-4 z-10 bg-slate-950/80 backdrop-blur-md text-[#FFCC00] text-[9px] font-sans font-extrabold uppercase px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-[#FFCC00]/30 shadow-lg">
                    <Flame className="w-3.5 h-3.5 text-[#FFCC00] animate-pulse" />
                    <span>LÍNEA POPULAR</span>
                  </div>

                  {/* Stunning Large Photo Layer */}
                  <div className="relative pt-[70%] overflow-hidden bg-slate-950">
                    <img
                      src={machine.imageUrl}
                      alt={machine.name}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90 transition-all filter brightness-95"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  </div>

                  {/* Creative Content Overlay inside Card */}
                  <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <span className="text-xs font-semibold text-[#FFCC00] font-sans tracking-wider uppercase flex items-center gap-1">
                        <Award className="w-4 h-4" /> {machine.model}
                      </span>
                      <h3 className="text-2xl font-black text-white group-hover:text-[#FFCC00] transition-all duration-300">
                        {machine.name}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {machine.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
                      <span className="text-emerald-400 text-xs font-bold font-sans flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" /> Explorar línea completa
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#FFCC00]/10 flex items-center justify-center group-hover:bg-[#FFCC00] transition-colors duration-300">
                        <ChevronRight className="w-4 h-4 text-[#FFCC00] group-hover:text-emerald-950 transition-colors" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* HIGHLY INTERACTIVE CENTER CALL-TO-ACTION BUTTON */}
            <div className="text-center pt-8">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleEnterFullCatalog('all')}
                className="bg-gradient-to-r from-emerald-800 via-emerald-600 to-emerald-800 text-white border-2 border-[#FFCC00] shadow-[0_0_25px_rgba(255,204,0,0.35)] hover:shadow-[0_0_35px_rgba(255,204,0,0.55)] px-12 py-5 rounded-full text-sm sm:text-base font-black uppercase tracking-wider font-sans transition-all cursor-pointer inline-flex items-center space-x-3"
              >
                <span>Ver Todo el Catálogo y Lista de Precios</span>
                <ArrowRight className="w-5 h-5 text-[#FFCC00] animate-pulse" />
              </motion.button>
              <div className="mt-3 text-slate-400 text-xs font-sans">
                Descubre variantes, fichas técnicas completas y nuestro simulador llanero
              </div>
            </div>
          </motion.div>
        ) : (
          /* VIEW 2: FULL COMPREHENSIVE SPECIALTY CATALOG WITH REAL-TIME SEARCH (BUSCADOR) */
          <motion.div
            key="full-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
            className="space-y-12"
          >
            {/* Top Back Action Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-emerald-900/40 pb-6">
              <button
                onClick={() => setViewMode('highlight')}
                className="inline-flex items-center space-x-2 text-slate-300 hover:text-[#FFCC00] font-sans font-bold text-xs uppercase bg-slate-900/60 hover:bg-slate-900 px-4 py-2.5 rounded-full border border-slate-800 hover:border-[#FFCC00]/40 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#FFCC00]" />
                <span>Volver al Inicio</span>
              </button>

              <div className="flex items-center space-x-2 text-xs font-sans text-[#FFCC00] bg-[#FFCC00]/10 border border-[#FFCC00]/25 px-3 py-1.5 rounded-full uppercase font-black">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFCC00]" />
                <span>CATÁLOGO COMPLETO ACTIVO</span>
              </div>
            </div>

            {/* REAL-TIME SEARCH BAR SECTION */}
            <div className="bg-slate-900/60 p-6 sm:p-8 rounded-3xl border border-slate-800/80 max-w-4xl mx-auto space-y-4 shadow-xl">
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-white font-sans">Buscador Inteligente de Equipos</h3>
                <p className="text-slate-400 text-xs mt-1">Escriba cualquier palabra técnica (ej. Udor, botalón, ABA, Sirius, toneladas, maíz) para encontrar su implemento.</p>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-emerald-500" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar maquinaria, repuesto, bomba, potencia o especificación técnica..."
                  className="w-full bg-slate-950 text-white placeholder-slate-500 pl-12 pr-10 py-4.5 rounded-2xl border border-slate-800 focus:outline-none focus:border-[#FFCC00] focus:shadow-[0_0_15px_rgba(255,204,0,0.2)] text-sm sm:text-base transition-all font-sans"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-[#FFCC00] text-xs font-sans font-bold"
                  >
                    Limpiar
                  </button>
                )}
              </div>
            </div>

            {/* Real-time Category Filters inside Full Mode */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3" id="catalog-filter-bar">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-4 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 border cursor-pointer font-sans ${
                    activeCategory === c.id
                      ? 'bg-gradient-to-r from-emerald-800 to-emerald-600 text-white border-[#FFCC00] shadow-[0_0_15px_rgba(255,204,0,0.25)]'
                      : 'bg-slate-900/90 text-slate-300 hover:text-[#FFCC00] border-slate-800 hover:border-[#FFCC00]/40'
                  }`}
                >
                  <span>{c.label}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                    activeCategory === c.id ? 'bg-[#FFCC00] text-emerald-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {c.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Real Filtered machinery Grid results */}
            {filteredMachines.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 md:gap-8" id="machinery-grid-list">
                <AnimatePresence mode="popLayout">
                  {filteredMachines.map((machine, idx) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ type: 'spring', stiffness: 70, damping: 14, delay: Math.min(idx * 0.05, 0.4) }}
                      key={machine.id}
                      className="bg-slate-900/80 border border-slate-800 hover:border-emerald-700 rounded-2xl xs:rounded-3xl overflow-hidden shadow-2xl hover:shadow-[0_0_30px_rgba(4,120,87,0.2)] transition-all flex flex-col group h-full relative"
                      id={`machine-card-${machine.id}`}
                    >
                      {/* Image Layer */}
                      <div className="relative pt-[54%] xs:pt-[62%] overflow-hidden bg-slate-950">
                        <img
                          src={machine.imageUrl}
                          alt={machine.name}
                          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 opacity-85"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                        
                        {machine.isNew && (
                          <span className="absolute top-2 left-2 xs:top-4 xs:left-4 bg-[#FFCC00] text-emerald-950 text-[7px] min-[360px]:text-[9px] font-sans font-black uppercase tracking-wider px-1.5 xs:px-3 py-0.5 xs:py-1 rounded-full shadow-md">
                            RECOMENDADO
                          </span>
                        )}
                        
                        <span className="absolute bottom-2 left-2 xs:bottom-4 xs:left-4 bg-emerald-950/90 text-emerald-300 font-sans text-[7px] min-[360px]:text-[9px] px-1.5 xs:px-2.5 py-0.5 xs:py-1 rounded-md border border-emerald-500/20 uppercase font-bold">
                          {machine.category}
                        </span>
                      </div>

                      {/* Info layer */}
                      <div className="p-3 xs:p-4 sm:p-5 md:p-6 flex-1 flex flex-col justify-between" id={`machine-details-body-${machine.id}`}>
                        <div>
                          <p className="text-[9px] xs:text-xs font-bold text-emerald-400 font-sans tracking-wider uppercase leading-none">{machine.model}</p>
                          <h3 className="text-xs xs:text-sm sm:text-lg md:text-xl font-bold text-white mt-1 group-hover:text-[#FFCC00] transition-colors font-sans line-clamp-1">{machine.name}</h3>
                          <p className="text-slate-300 text-[10px] xs:text-xs md:text-[13px] leading-normal xs:leading-relaxed mt-1 xs:mt-2.5 line-clamp-2 md:line-clamp-3 font-sans">
                            {machine.description}
                          </p>

                          {/* Cost Variants */}
                          {machine.priceVariants && machine.priceVariants.length > 0 && (
                            <div className="mt-2 xs:mt-4 space-y-1 xs:space-y-2 bg-slate-950/60 p-2 xs:p-3.5 rounded-xl xs:rounded-2xl border border-slate-800">
                              <span className="text-[8px] xs:text-[10px] uppercase font-sans tracking-wider text-slate-400 font-black flex items-center gap-1">
                                <Tag className="w-3 xs:w-3.5 h-3 xs:h-3.5 text-[#FFCC00]" /> Variantes
                              </span>
                              <div className="space-y-1 max-h-[70px] xs:max-h-[120px] overflow-y-auto pr-1">
                                {machine.priceVariants.map((variant, index) => (
                                  <div key={index} className="flex justify-between items-center text-[9px] xs:text-xs border-b border-slate-850 pb-1 last:border-0 last:pb-0">
                                    <span className="text-slate-300 truncate max-w-[90px] xs:max-w-[190px] font-sans" title={variant.name}>
                                      {variant.name}
                                    </span>
                                    <span className="text-[#FFCC00] font-sans font-black whitespace-nowrap">
                                      ${variant.price}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Interactive Buttons - font changed to Font-Sans (Poppins) */}
                        <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-1 xs:gap-2 mt-3 xs:mt-6">
                          <button
                            onClick={() => setSelectedMachine(machine)}
                            className="border border-slate-700 text-slate-300 hover:text-white hover:border-[#FFCC00] hover:bg-slate-800/50 rounded-lg xs:rounded-2xl py-1.5 xs:py-3 text-[9px] xs:text-xs font-bold uppercase transition-all tracking-wider font-sans flex items-center justify-center space-x-1 cursor-pointer"
                          >
                            <Maximize2 className="w-3 h-3 xs:w-3.5 xs:h-3.5" />
                            <span>Ficha</span>
                          </button>
                          <button
                            onClick={() => onOpenQuote(machine.id)}
                            className="bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white rounded-lg xs:rounded-2xl py-1.5 xs:py-3 text-[9px] xs:text-xs font-bold uppercase transition-all tracking-wider font-sans shadow-md hover:shadow-[0_0_15px_rgba(4,120,87,0.3)] border border-emerald-500/20 hover:border-[#FFCC00]/50 flex items-center justify-center cursor-pointer"
                          >
                            <span>Cotizar</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              /* No search results feedback */
              <div className="text-center py-16 bg-slate-900/35 border border-slate-800 rounded-3xl max-w-xl mx-auto space-y-4">
                <div className="text-4xl">🌾</div>
                <h4 className="text-lg font-bold text-white font-sans">No se encontraron maquinaria coincidente</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Busca con otra especificación o limpia la búsqueda actual. Ofrecemos adaptaciones completas a pedido del productor.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                  className="bg-emerald-800 text-white font-sans font-bold text-xs uppercase px-5 py-2.5 rounded-xl border border-emerald-600 hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  Restablecer Filtros
                </button>
              </div>
            )}

            {/* Back to high impact view link */}
            <div className="text-center pt-8">
              <button
                onClick={() => setViewMode('highlight')}
                className="text-slate-400 hover:text-[#FFCC00] font-sans font-bold text-xs uppercase underline cursor-pointer"
              >
                ← Volver a la vista de Equipos Destacados
              </button>
            </div>
          </motion.div>
        )}

        {/* Support note below grid styled organically */}
        <div className="mt-16 text-center text-xs text-slate-300 max-w-2xl mx-auto font-sans bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-center gap-3" id="catalog-support-disclaimer">
          <Wrench className="w-5 h-5 text-[#FFCC00] shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
          <span>¿Buscas implementos Bernardin específicos, repuestos clásicos o planes especiales de adaptación para tu finca? <button onClick={() => onOpenQuote('')} className="text-[#FFCC00] font-black underline hover:text-amber-300 transition-colors cursor-pointer">Solicita cotización abierta aquí</button> 🌾</span>
        </div>
      </div>

      {/* Dynamic Ficha Técnica Modals with built-in Nature/Soil impact calculator */}
      <AnimatePresence>
        {selectedMachine && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Dark nature blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMachine(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />

            {/* Modal Body container with gorgeous green-blue gradients */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 70, damping: 14 }}
              className="relative bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-emerald-800 z-10"
              id="technical-spec-modal"
            >
              {/* Cover section (Blue gradient with Yellow highlight) */}
              <div className="relative bg-gradient-to-r from-emerald-950 to-sky-950 text-white p-6 sm:p-8 flex items-center justify-between border-b border-emerald-800/55">
                <div>
                  <span className="text-[10px] font-sans tracking-widest text-emerald-950 bg-[#FFCC00] font-extrabold px-3 py-1.5 rounded-full uppercase">
                    Ficha Técnica Oficial
                  </span>
                  <h3 className="text-xl sm:text-3xl font-bold tracking-tight mt-2 text-white font-sans">{selectedMachine.name}</h3>
                  <p className="text-xs text-sky-400 font-sans mt-0.5">{selectedMachine.model}</p>
                </div>
                <button
                  onClick={() => setSelectedMachine(null)}
                  className="text-white/60 hover:text-white bg-slate-800/65 hover:bg-slate-700/80 rounded-full p-2.5 transition-colors focus:outline-none cursor-pointer font-sans"
                  aria-label="Cerrar ficha"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-8">
                {/* Introduction section */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5 relative rounded-2xl overflow-hidden bg-slate-950 aspect-[4/3] shadow-lg border border-slate-800">
                    <img 
                      src={selectedMachine.imageUrl} 
                      alt={selectedMachine.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  </div>
                  <div className="md:col-span-7 space-y-3 text-slate-200">
                    <h4 className="text-sm uppercase tracking-wider font-sans font-bold text-emerald-400 flex items-center gap-1.5 border-b border-emerald-900/60 pb-2">
                      <Info className="w-4 h-4 text-[#FFCC00]" /> Descripción Tecnológica
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed font-sans">
                      {selectedMachine.description}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="bg-emerald-900/30 border border-emerald-800/40 p-2.5 rounded-xl">
                        <span className="block text-[9px] uppercase font-sans font-bold text-emerald-300">Garantía Activa</span>
                        <span className="text-xs font-semibold text-white font-sans">Soporte llanero</span>
                      </div>
                      <div className="bg-sky-900/30 border border-sky-800/40 p-2.5 rounded-xl">
                        <span className="block text-[9px] uppercase font-sans font-bold text-sky-300">Repuestos directos</span>
                        <span className="text-xs font-semibold text-white font-sans font-sans">Almacén Acarigua</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Variants lists */}
                {selectedMachine.priceVariants && selectedMachine.priceVariants.length > 0 && (
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                    <h4 className="text-sm uppercase tracking-wider font-sans font-bold text-[#FFCC00] flex items-center gap-2 border-b border-slate-800 pb-3.5 mb-4">
                      <Tag className="w-4 h-4 text-[#FFCC00]" /> Configuración y Precios de Venta (USD)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedMachine.priceVariants.map((v, idx) => (
                        <div key={idx} className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex justify-between items-center hover:border-emerald-700 transition-colors">
                          <span className="text-xs text-slate-300 font-medium pr-2 font-sans">{v.name}</span>
                          <span className="text-lg font-sans font-black text-[#FFCC00] whitespace-nowrap">${v.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Specifications Grid */}
                {selectedMachine.specs && Object.keys(selectedMachine.specs).length > 0 && (
                  <div>
                    <h4 className="text-sm uppercase tracking-wider font-sans font-bold text-emerald-400 flex items-center gap-1.5 border-b border-emerald-900/60 pb-2 mb-4">
                      <SlidersHorizontal className="w-4 h-4 text-[#FFCC00]" /> Especificaciones Técnicas
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-slate-300">
                      {Object.entries(selectedMachine.specs).map(([label, value], idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs border-b border-emerald-950 pb-2">
                          <span className="text-slate-400 font-sans font-medium">{label}:</span>
                          <span className="text-white font-bold text-right pl-4 font-sans">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nature planning impact simulator */}
                <div className="bg-gradient-to-r from-emerald-950 to-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-lg border border-[#FFCC00]/30">
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-md space-y-2">
                      <span className="text-[9px] font-sans tracking-widest text-[#FFCC00] font-extrabold bg-[#FFCC00]/10 border border-[#FFCC00]/30 px-2.5 py-1 rounded-full uppercase inline-block">
                        PROYECCIÓN DE DESEMPEÑO LLANERO
                      </span>
                      <h4 className="text-lg font-bold tracking-tight text-white font-sans">Calculadora Orgánica de Rendimiento</h4>
                      <p className="text-slate-300 text-xs font-sans">
                        Defina la cantidad de hectáreas cultivables para planificar el rendimiento de este equipo Bernardin de cara al ciclo de lluvias.
                      </p>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-emerald-800/80 text-center shrink-0">
                      <span className="block text-[9px] uppercase font-sans text-slate-400">Superficie Total</span>
                      <span className="text-2xl font-bold text-[#FFCC00] font-sans">{calcHectares} Hectáreas</span>
                    </div>
                  </div>

                  {/* Range Slider */}
                  <div className="mt-6 relative z-10">
                    <input
                      type="range"
                      min="20"
                      max="1200"
                      step="20"
                      value={calcHectares}
                      onChange={(e) => setCalcHectares(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FFCC00] focus:outline-none"
                    />
                    <div className="flex justify-between text-[9px] font-sans text-slate-450 mt-2">
                      <span>20 Ha (Área Familiar)</span>
                      <span>500 Ha</span>
                      <span>1200 Ha (Asociación o Producción Masiva)</span>
                    </div>
                  </div>

                  {/* Calculation results */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-[9px] font-sans uppercase text-slate-400">Tiempo de Trabajo</span>
                        <span className="text-base font-bold text-white font-sans">
                          ~ {calculateEnvironmentalMetrics(selectedMachine.name, calcHectares).days} Jornadas
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start space-x-3">
                      <Fuel className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-[9px] font-sans uppercase text-slate-400">Consumo de Combustible</span>
                        <span className="text-base font-bold text-white font-sans">
                          {calculateEnvironmentalMetrics(selectedMachine.name, calcHectares).liters.toLocaleString()} Litros
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start space-x-3">
                      <Sparkles className="w-5 h-5 text-[#FFCC00] mt-0.5 shrink-0" />
                      <div>
                        <span className="block text-[9px] font-sans uppercase text-[#FFCC00]">Optimización Nutricional</span>
                        <span className="text-base font-bold text-[#FFCC00] font-sans">
                          +{calculateEnvironmentalMetrics(selectedMachine.name, calcHectares).savedKg.toLocaleString()} kg/insumos
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer buttons of modal (Nature styling, dark blue with Caterpillar yellow highlights) */}
              <div className="bg-slate-950 p-6 border-t border-emerald-900/50 grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
                <button
                  onClick={() => setSelectedMachine(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-305 py-3 rounded-2xl font-bold font-sans text-xs uppercase tracking-wider transition-colors border border-slate-800 cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => {
                    const id = selectedMachine.id;
                    setSelectedMachine(null);
                    onOpenQuote(id);
                  }}
                  className="bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white border border-[#FFCC00] hover:shadow-[0_0_15px_rgba(255,204,0,0.4)] py-3 rounded-2xl font-black font-sans text-xs uppercase tracking-wider transition-all transform hover:-translate-y-0.5 cursor-pointer text-center"
                >
                  Solicitar Información Comercial ➔
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
