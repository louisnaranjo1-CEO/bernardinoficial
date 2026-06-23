import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KEY_DIFFERENTIALS, DEALER_BRANCHES } from '../data/machineryData';
import { 
  Wrench, 
  Truck, 
  Calculator, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  MessageSquare, 
  ShieldAlert, 
  Check, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { DealerBranch } from '../types';

export default function TechnicalSupport() {
  const [selectedBranch, setSelectedBranch] = useState<DealerBranch>(DEALER_BRANCHES[0]);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-emerald-400" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-emerald-400" />;
      case 'Calculator':
        return <Calculator className="w-6 h-6 text-emerald-400" />;
      default:
        return <Wrench className="w-6 h-6 text-emerald-400" />;
    }
  };

  const handleBranchWhatsApp = (branch: DealerBranch) => {
    const text = encodeURIComponent(`Hola Bernardin Venezuela, me comunico sobre la sucursal de ${branch.city}. Necesito soporte técnico / repuestos.`);
    window.open(`https://wa.me/${branch.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 bg-gradient-to-br from-sky-950 via-[#0a1e36] to-emerald-950 text-white relative overflow-hidden border-t border-emerald-800" id="soporte">
      {/* Visual metallic industrial pattern overlay */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(240,240,240,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(240,240,240,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-emerald-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#FFCC00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="support-grid-wrapper">
        {/* Intro header */}
        <div className="max-w-3xl mb-16 text-left" id="support-header-box">
          <span className="text-xs font-mono font-black tracking-widest text-[#FFCC00] uppercase bg-[#FFCC00]/10 border border-[#FFCC00]/30 px-3.5 py-1.5 rounded-full inline-block">
            RESPALDO TOTAL EN EL PAÍS
          </span>
          <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-white mt-4">
            Operatividad Sin Detenciones: <br />El Factor Diferencial Bernardin
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl">
            Sabemos que un día parado en plena zafra arrocera o maicera se traduce en miles de dólares perdidos. Rediseñamos nuestro modelo de negocio para asegurar inventario físico en Venezuela y cuadrillas móviles veloces.
          </p>
        </div>

        {/* 3 Key Differentials in a Bento Grid structure */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20" id="differentials-grid">
          {KEY_DIFFERENTIALS.map((diff, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              key={idx}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/50 hover:bg-slate-900/80 transition-all flex flex-col justify-between"
              id={`diff-card-${idx}`}
            >
              <div>
                <div className="w-12 h-12 bg-[#004B23]/40 border border-emerald-500/40 rounded-xl flex items-center justify-center mb-5 shadow-inner">
                  {getIcon(diff.iconName)}
                </div>
                <h3 className="text-xl font-display font-black text-white">{diff.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                  {diff.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center space-x-2 text-xs font-sans text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span className="font-extrabold">{diff.bulletPoint}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Dealer / Depot map section */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 sm:p-10" id="concesionarios-interactive-map">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: branches navigation and geographic visualization */}
            <div className="lg:col-span-5 space-y-5" id="branches-selection-menu">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">SOPORTE DE PROXIMIDAD</span>
                <h3 className="text-xl sm:text-2xl font-sans font-black text-white mt-1">Nuestras Oficinas en Venezuela</h3>
                <p className="text-xs text-slate-400 mt-1">Haz clic para consultar repuestos y coordinar servicios técnicos directos de cada zona.</p>
              </div>

              {/* Branch Selector Buttons */}
              <div className="space-y-3">
                {DEALER_BRANCHES.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBranch(b)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                      selectedBranch.id === b.id
                        ? 'bg-gradient-to-r from-emerald-800 to-emerald-950 border-[#FFCC00] text-white shadow-lg'
                        : 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${selectedBranch.id === b.id ? 'bg-white/10 text-[#FFCC00]' : 'bg-slate-950 text-emerald-400'}`}>
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm">{b.city}</h4>
                        <p className="text-[10px] text-slate-400 font-sans font-bold">Edo. {b.state}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedBranch.id === b.id ? 'rotate-90 text-[#FFCC00]' : 'text-slate-500'}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right side: Selected branch details cards with simulated active mechanic statuses */}
            <div className="lg:col-span-7" id="branch-details-display-box">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedBranch.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-emerald-950 border-l border-b border-emerald-900 px-3 py-1 text-[#FFCC00] text-[10px] font-sans font-bold rounded-bl-xl uppercase tracking-wider">
                    Sede {selectedBranch.state}
                  </div>

                  {/* Branch Main Title */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-sans font-black text-white">{selectedBranch.city}</h3>
                    <div className="flex items-center space-x-2 mt-2 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{selectedBranch.address}</span>
                    </div>
                  </div>

                  {/* Manager and operations data */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-800">
                    <div className="space-y-1">
                      <span className="block text-[10px] uppercase font-sans font-bold tracking-wider text-slate-500">Responsable de Sede</span>
                      <div className="flex items-center space-x-2 text-xs font-semibold text-slate-200">
                        <User className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{selectedBranch.manager}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[10px] uppercase font-sans font-bold tracking-wider text-slate-500">Respuesta Local</span>
                      <div className="flex items-center space-x-2 text-xs text-slate-200 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>Mecánicos Activos en Ruta de Fincas</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact channels direct clicks */}
                  <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href={`tel:${selectedBranch.phone.replace(/[^+\d]/g, '')}`}
                      className="border border-slate-800 hover:border-slate-705 bg-slate-950/40 p-3 rounded-xl flex items-center justify-center space-x-2 text-xs font-sans font-bold hover:text-white transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>Llamar Central</span>
                    </a>
                    
                    <a
                      href={`mailto:${selectedBranch.email}`}
                      className="border border-slate-800 hover:border-slate-705 bg-slate-950/40 p-3 rounded-xl flex items-center justify-center space-x-2 text-xs font-sans font-bold hover:text-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>Escribir Correo</span>
                    </a>

                    <button
                      onClick={() => handleBranchWhatsApp(selectedBranch)}
                      className="bg-gradient-to-r from-emerald-800 to-emerald-600 hover:from-emerald-700 hover:to-emerald-500 text-white border border-[#FFCC00]/30 p-3 rounded-xl flex items-center justify-center space-x-2 text-xs font-sans font-black uppercase tracking-wider transition-transform transform hover:-translate-y-0.5 cursor-pointer shadow-lg"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current text-[#FFCC00]" />
                      <span>Soporte WhatsApp</span>
                    </button>
                  </div>

                  {/* Warranty disclaimer */}
                  <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>
                      <strong>Importante:</strong> Todas nuestras sucursales cuentan con herramientas originales calibradas de fábrica, repuestos directos y técnicos capacitados. No arriesgues tu motor con piezas alternas sin homologar.
                    </span>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
