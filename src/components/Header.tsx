import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare, Shield, Check, Send } from 'lucide-react';
import { DealerBranch } from '../types';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
  onOpenQuote: (machineId?: string) => void;
  branches: DealerBranch[];
}

export default function Header({ onNavClick, activeSection, onOpenQuote, branches }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showWhaWidget, setShowWhaWidget] = useState(false);
  const [whaStep, setWhaStep] = useState<'welcome' | 'form' | 'sent'>('welcome');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerName, setCustomerName] = useState('');

  const menuItems = [
    { name: 'Inicio', id: 'inicio' },
    { name: 'Maquinaria', id: 'maquinaria' },
    { name: 'Repuestos y Soporte', id: 'soporte' },
    { name: 'Nosotros', id: 'nosotros' },
    { name: 'Contacto', id: 'contacto' }
  ];

  const handleNavClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  const handleWhaOption = (option: string) => {
    setSelectedTopic(option);
    setWhaStep('form');
  };

  const submitWhaRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName && customerPhone) {
      setWhaStep('sent');
      // Simulated redirect after delay or just showing success
      setTimeout(() => {
        const text = encodeURIComponent(`Hola Bernardin Venezuela, mi nombre es ${customerName}. Deseo información sobre: ${selectedTopic}. Mi ubicación es en el campo venezolano.`);
        window.open(`https://wa.me/584145551234?text=${text}`, '_blank');
      }, 1500);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-md" id="header-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between" id="header_container">
          {/* Custom Styled Bernardin Logo */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => handleNavClick('inicio')}
            id="brand-logo"
          >
            <img 
              src="https://firebasestorage.googleapis.com/v0/b/equipazoapp.firebasestorage.app/o/Bernardin%2Fbernardin.png?alt=media" 
              alt="Bernardin Logo" 
              className="w-auto h-11 object-contain hover:brightness-110 transition-all font-sans"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2 bg-slate-100 p-1.5 rounded-full border border-slate-200" id="desktop-nav">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-xs font-sans font-extrabold transition-all duration-300 cursor-pointer px-4.5 py-2.5 rounded-full tracking-wide whitespace-nowrap uppercase ${
                  activeSection === item.id 
                    ? 'bg-[#FFCC00] text-emerald-950 shadow-[0_4px_12px_rgba(255,204,0,0.3)] scale-105' 
                    : 'bg-[#FFCC00]/5 text-emerald-900 hover:bg-[#FFCC00] hover:text-emerald-950 hover:shadow-md border border-[#FFCC00]/10'
                }`}
                id={`nav-${item.id}`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Live Action button */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => setShowWhaWidget(true)}
              className="flex items-center space-x-2 border border-emerald-500/30 bg-white/70 hover:bg-white text-emerald-900 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider font-sans transition-all shadow-sm"
              id="btn-whatsapp-direct"
            >
              <MessageSquare className="w-4 h-4 fill-emerald-600 text-emerald-600 animate-bounce" />
              <span>Soporte WhatsApp</span>
            </button>
            <button
              onClick={() => onOpenQuote()}
              className="bg-gradient-to-r from-emerald-800 to-[#0a2035] hover:from-emerald-700 hover:to-sky-950 text-white border border-[#FFCC00] hover:shadow-[0_0_15px_rgba(255,204,0,0.3)] px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider font-sans transition-all transform hover:-translate-y-0.5 shadow-md flex items-center space-x-2 cursor-pointer"
              id="btn-quote-header"
            >
              <span>Cotizar Maquinaria</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setShowWhaWidget(true)}
              className="p-2 text-emerald-600 hover:bg-slate-50 rounded-full"
              title="Atención al productor"
            >
              <MessageSquare className="w-5 h-5 fill-emerald-600" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-md"
              id="btn-mobile-menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-slate-50 border-t border-slate-100 divide-y divide-slate-100"
              id="mobile-nav-drawer"
            >
              <div className="px-4 py-5 space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left py-3 px-4 rounded-xl text-sm font-sans font-extrabold uppercase transition-all tracking-wide ${
                      activeSection === item.id 
                        ? 'bg-[#FFCC00] text-emerald-950 shadow-sm border border-[#FFCC00]/40' 
                        : 'bg-white text-slate-800 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                <div className="pt-4 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setShowWhaWidget(true);
                    }}
                    className="flex items-center justify-center space-x-2 border border-emerald-500 bg-white text-[#004B23] py-2.5 rounded-lg text-xs font-bold uppercase font-sans"
                  >
                    <MessageSquare className="w-4 h-4 fill-emerald-600" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenQuote();
                    }}
                    className="bg-[#0F2355] text-white py-2.5 rounded-lg text-xs font-bold uppercase text-center font-sans"
                  >
                    Cotizar Ahora
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating Interactive WhatsApp Assistant Drawer */}
      <AnimatePresence>
        {showWhaWidget && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            id="whatsapp-widget-drawer"
          >
            {/* Header of widget */}
            <div className="bg-[#004B23] p-4 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center font-bold text-lg">
                    🌾
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#004B23] rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm">Soporte Bernardin Venezuela</h4>
                  <p className="text-[10px] text-emerald-200">Asesoría técnica y cotización inmediata</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowWhaWidget(false);
                  setWhaStep('welcome');
                }}
                className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content of widget based on state */}
            <div className="p-4 bg-slate-50 min-h-[220px] max-h-[360px] overflow-y-auto">
              {whaStep === 'welcome' && (
                <div className="space-y-3">
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                    <p className="text-xs text-slate-700 leading-relaxed">
                      ¡Un saludo productor del campo! 🚜 Estamos listos para atenderle directo de productor a productor, con repuestos en mano y soporte en finca.
                    </p>
                    <p className="text-[10px] text-slate-400 mt-2 font-sans font-semibold">Tiempo promedio de respuesta comercial: Menos de 15 min</p>
                  </div>
                  <p className="text-xs font-black text-slate-500 uppercase tracking-wider font-sans">Seleccione su consulta:</p>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleWhaOption('Cotización de Maquinaria Bernardin')}
                      className="w-full text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 p-2.5 rounded-lg text-xs font-medium text-slate-800 flex items-center justify-between group transition-colors"
                    >
                      <span>🌾 Cotizar Línea de Equipos Recientes</span>
                      <span className="text-[#004B23] opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all font-bold">➔</span>
                    </button>
                    <button
                      onClick={() => handleWhaOption('Consulta sobre Adaptabilidad de Terrenos')}
                      className="w-full text-left bg-white hover:bg-[#0F2355]/5 border border-slate-200 hover:border-[#0f2d45]/30 p-2.5 rounded-lg text-xs font-medium text-slate-800 flex items-center justify-between group transition-colors"
                    >
                      <span>⛰️ Asesoría de Copiado y Suelos Húmedos</span>
                      <span className="text-[#0F2355] opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all font-bold">➔</span>
                    </button>
                    <button
                      onClick={() => handleWhaOption('Catálogo de Repuestos Originales')}
                      className="w-full text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 p-2.5 rounded-lg text-xs font-medium text-slate-800 flex items-center justify-between group transition-colors"
                    >
                      <span>⚙️ Stock de Repuestos Central Acarigua</span>
                      <span className="text-[#004B23] opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all font-bold">➔</span>
                    </button>
                    <button
                      onClick={() => handleWhaOption('Asistencia Técnica de Campo')}
                      className="w-full text-left bg-white hover:bg-[#0F2355]/5 border border-slate-200 hover:border-[#0f2d45]/30 p-2.5 rounded-lg text-xs font-medium text-slate-800 flex items-center justify-between group transition-colors"
                    >
                      <span>🚒 Solicitar Mecánico de Emergencia</span>
                      <span className="text-[#0F2355] opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all font-bold">➔</span>
                    </button>
                  </div>
                </div>
              )}

              {whaStep === 'form' && (
                <form onSubmit={submitWhaRequest} className="space-y-3">
                  <div className="bg-emerald-50 text-[#004B23] p-2.5 rounded-lg text-[11px] font-medium border border-emerald-100 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Selección: <strong>{selectedTopic}</strong></span>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-sans font-extrabold text-slate-500 mb-1">Tu Nombre o Finca</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Don Antonio - Finca El Regalo"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-sans font-extrabold text-slate-500 mb-1">Teléfono o WhatsApp</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Ej. 0414-1234567"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setWhaStep('welcome')}
                      className="border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-lg p-2 text-xs font-bold font-sans transition-colors"
                    >
                      Atrás
                    </button>
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg p-2 text-xs font-bold font-sans transition-colors flex items-center justify-center space-x-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Conectar</span>
                    </button>
                  </div>
                </form>
              )}

              {whaStep === 'sent' && (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm">¡Abriendo WhatsApp Comercial!</h5>
                    <p className="text-xs text-slate-500 mt-1">Conectándole con nuestro jefe de zona en Portuguesa o Barinas en segundos...</p>
                  </div>
                  <div className="text-[10px] text-slate-400 font-sans font-bold italic animate-pulse">Redireccionando de forma segura...</div>
                </div>
              )}
            </div>

            {/* Bottom Footer block */}
            <div className="bg-slate-100 p-2.5 text-slate-500 text-[10px] font-sans font-bold text-center border-t border-slate-200">
              ⚡ Respaldamos tu cosecha de extremo a extremo.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
