import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/machineryData';
import { Testimonial } from '../types';
import { Star, Quote, Plus, X, MessageSquare, ThumbsUp, Send, Check } from 'lucide-react';

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>(TESTIMONIALS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Turén, Portuguesa');
  const [crop, setCrop] = useState('');
  const [machineUsed, setMachineUsed] = useState('Cosechadora M230 Axial');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && quote && crop) {
      const newTestimonial: Testimonial = {
        id: `test_user_${Date.now()}`,
        name,
        location,
        crop,
        machineUsed,
        quote,
        rating,
        avatarUrl: `https://picsum.photos/seed/${name.replace(/\s+/g, '')}/100/100`
      };

      setItems([newTestimonial, ...items]);
      setSubmitted(true);
      setTimeout(() => {
        setShowAddModal(false);
        setSubmitted(false);
        // Reset states
        setName('');
        setCrop('');
        setQuote('');
      }, 1500);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white via-emerald-50/20 to-slate-100 relative overflow-hidden" id="nosotros">
      {/* Dynamic diagonal decorative farm-line */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-700/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-10 bottom-10 w-80 h-80 bg-sky-900/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="testimonials-wrapper">
        {/* Header summary and action button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6" id="testimonials-header-block">
          <div className="max-w-2xl text-left">
            <span className="text-xs font-mono font-black tracking-widest text-[#FFCC00] uppercase bg-[#FFCC00]/10 border border-[#FFCC00]/30 px-3.5 py-1.5 rounded-full inline-block">
              LA VOZ DEL CAMPO VENEZOLANO
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-900 mt-4">
              La Opinión de Quienes Hacen Rendir la Tierra
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Conoce las experiencias reales de productores agrícolas, cooperativas, y contratistas de cosecha que eligieron Bernardin para resguardar su inversión en el campo nacional.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white border-2 border-transparent hover:border-[#FFCC00] hover:shadow-[0_0_15px_rgba(4,120,87,0.3)] px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider font-mono transition-all transform hover:-translate-y-0.5 shadow-md flex items-center justify-center space-x-2 shrink-0 cursor-pointer self-start md:self-end"
            id="btn-add-producer-testimonial"
          >
            <Plus className="w-4 h-4" />
            <span>Compartir mi Experiencia</span>
          </button>
        </div>

        {/* Aggregate KPI Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 bg-white border border-slate-200 rounded-3xl p-6 text-center shadow-lg" id="testimonials-kpi">
          <div className="p-3 border-r border-slate-200 last:border-0">
            <span className="block text-2xl sm:text-3xl font-sans font-black text-emerald-800">100%</span>
            <span className="block text-[10px] sm:text-xs font-mono text-slate-500 uppercase tracking-wider mt-1">Repuestos Clave en País</span>
          </div>
          <div className="p-3 md:border-r border-slate-200 last:border-0">
            <span className="block text-2xl sm:text-3xl font-sans font-black text-emerald-950">35.000+</span>
            <span className="block text-[10px] sm:text-xs font-mono text-slate-500 uppercase tracking-wider mt-1">Ha Cosechadas Anualmente</span>
          </div>
          <div className="p-3 border-r border-slate-200 last:border-0">
            <span className="block text-2xl sm:text-3xl font-sans font-black text-emerald-800">4.9 / 5</span>
            <span className="block text-[10px] sm:text-xs font-mono text-slate-500 uppercase tracking-wider mt-1">Satisfacción Postventa</span>
          </div>
          <div className="p-3 last:border-0">
            <span className="block text-2xl sm:text-3xl font-sans font-black text-emerald-950">24h Máx</span>
            <span className="block text-[10px] sm:text-xs font-mono text-slate-500 uppercase tracking-wider mt-1">Atención de Urgencia</span>
          </div>
        </div>

        {/* Testimonials Masonry / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-grid-shelf">
          <AnimatePresence mode="popLayout">
            {items.map((t, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={t.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl transition-all relative group"
                id={`testimonial-card-${t.id}`}
              >
                {/* Quote Quote mark in top-right */}
                <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-200 group-hover:text-emerald-100 transition-colors pointer-events-none" />

                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 fill-current ${i < t.rating ? 'text-amber-500' : 'text-slate-300'}`} />
                    ))}
                  </div>

                  {/* Main quote */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic relative z-10">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                {/* Author Section */}
                <div className="flex items-center space-x-4 pt-6 border-t border-slate-200/80 mt-6" id={`test-author-${t.id}`}>
                  <img
                    src={t.avatarUrl}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#004B23]/40 bg-white"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${t.name}`;
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm sm:text-base leading-none">{t.name}</h4>
                    <p className="text-[11px] text-[#004B23] font-bold mt-1 font-mono">{t.location}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{t.crop}</p>
                    <span className="inline-block bg-[#0F2355]/10 text-[#0F2355] text-[9px] font-bold font-mono px-2 py-0.5 rounded-md mt-2">
                      🚜 {t.machineUsed}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Slide-over interactive Pop-up for sharing testimonials */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full border border-slate-300 z-10 p-6 sm:p-8"
              id="add-testimonial-modal-box"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                <div>
                  <h3 className="text-xl font-display font-black text-slate-900">Registrar Testimonio</h3>
                  <p className="text-xs text-slate-500">¿Eres productor o conductor de un equipo Bernardin en Venezuela?</p>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-display font-black text-slate-900">¡Testimonio Guardado!</h4>
                    <p className="text-xs text-slate-500 mt-1">Gracias por respaldar de productor a productor la credibilidad en el país.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAddTestimonial} className="space-y-4" id="add-testimonial-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 mb-1">Nombre Completo</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Ing. Luis Altuve"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 mb-1">Ubicación (Estado)</label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] focus:bg-white transition-all"
                      >
                        <option value="Turén, Portuguesa">Turén, Portuguesa</option>
                        <option value="Calabozo, Guárico">Calabozo, Guárico</option>
                        <option value="Barinas, Barinas">Barinas, Barinas</option>
                        <option value="San Carlos, Cojedes">San Carlos, Cojedes</option>
                        <option value="El Sombrero, Guárico">El Sombrero, Guárico</option>
                        <option value="El Tocuyo, Lara">El Tocuyo, Lara</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 mb-1">Asociación o Finca</label>
                      <input
                        type="text"
                        required
                        value={crop}
                        onChange={(e) => setCrop(e.target.value)}
                        placeholder="Ej. Hacienda El Toro (Arroz)"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 mb-1">Maquinaria Bernardin</label>
                      <select
                        value={machineUsed}
                        onChange={(e) => setMachineUsed(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] focus:bg-white transition-all"
                      >
                        <option value="Cosechadora M230 Axial">Cosechadora M230 Axial</option>
                        <option value="Cosechadora M21 Evolution">Cosechadora M21 Evolution</option>
                        <option value="Tractor Bernardin Foz 260">Tractor Foz 260</option>
                        <option value="Sembradora Orion 48-18">Sembradora Orion 48-18</option>
                        <option value="Tolva Autodescargable T24">Tolva Autodescargable T24</option>
                        <option value="Rastra RX-36 Pesada">Rastra RX-36 Pesada</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 mb-1">Tu Mensaje / Reseña o Cita</label>
                    <textarea
                      required
                      rows={3}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Explica cómo se desempeñó la máquina en tu terreno y la respuesta del equipo postventa..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 mb-1.5">Tu Calificación</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="focus:outline-none"
                        >
                          <Star className={`w-6 h-6 ${star <= rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl text-xs font-bold font-mono uppercase tracking-wider"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="bg-[#004B23] hover:bg-[#003c1c] text-white py-3 rounded-xl text-xs font-black font-mono uppercase tracking-wider flex items-center justify-center space-x-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Publicar</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
