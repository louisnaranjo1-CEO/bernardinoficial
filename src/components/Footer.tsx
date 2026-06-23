import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DEALER_BRANCHES, MACHINERY_DATA } from '../data/machineryData';
import { 
  Instagram, 
  Phone, 
  MapPin, 
  Mail, 
  CheckCircle, 
  Send, 
  Globe, 
  Activity, 
  ShieldAlert, 
  MessageSquare,
  Building
} from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
  onOpenQuote: (machineId?: string) => void;
}

export default function Footer({ onNavClick, onOpenQuote }: FooterProps) {
  // Simple footer form states
  const [name, setName] = useState('');
  const [state, setState] = useState('Portuguesa');
  const [phone, setPhone] = useState('');
  const [interestId, setInterestId] = useState(MACHINERY_DATA[0].id);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSimpleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        // Clean fields
        setName('');
        setPhone('');
        alert('🚜 ¡Solicitud Registrada! Un asesor técnico regional se comunicará directamente a su teléfono celular.');
      }, 1500);
    }
  };

  return (
    <>
      {/* Pre-Footer: Simple Contact Form Section */}
      <section className="py-20 bg-slate-100 relative border-t border-slate-200" id="contacto">
        {/* Subtle grid pattern resembling seed cultivation furrows */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="prefooter-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Box: Informational and Support Oriented text */}
            <div className="lg:col-span-5 space-y-6" id="prefooter-info">
              <div>
                <span className="text-xs font-mono font-black tracking-widest text-[#FFCC00] uppercase bg-[#FFCC00]/10 border border-[#FFCC00]/35 px-3 py-1.5 rounded-full inline-block">
                  INVERSIÓN SECUNDADA
                </span>
                <h3 className="text-3xl sm:text-4xl font-sans font-black text-slate-900 tracking-tight mt-4">
                  Comienza Hoy a Planificar Tu Siguiente Ciclo
                </h3>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Déjanos tu contacto y nos comunicaremos contigo de inmediato. No enviamos spam ni tecnicismos vacíos: recibirás un trato directo de productor a productor con asesoría útil sobre rendimiento por hectáreas, stock de repuestos y soporte técnico garantizado en Venezuela.
              </p>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3 text-xs text-slate-700">
                  <div className="bg-[#004B23]/15 text-[#004B23] p-1.5 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block">Soporte Continuo Garantizado</span>
                    <span className="text-slate-500">Cada venta incluye visitas periódicas de control e inspección preventiva.</span>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 text-xs text-slate-700">
                  <div className="bg-[#004B23]/15 text-[#004B23] p-1.5 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold block">Tasa de Entrega Inmediata</span>
                    <span className="text-slate-500">Contamos con modelos listos para entrega en concesionario Acarigua.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Box: The Interactive Simple Form */}
            <div className="lg:col-span-7" id="prefooter-form-wrapper">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#004B23]" />
                
                <div className="mb-6">
                  <h4 className="text-lg font-display font-black text-slate-900">Formulario del Productor</h4>
                  <p className="text-xs text-slate-500 mt-1">Ingresa tus datos y tu zona geográfica para asignarte el asesor indicado.</p>
                </div>

                <AnimatePresence mode="wait">
                  {formSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-10 space-y-4"
                    >
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="w-10 h-10 stroke-[2.5]" />
                      </div>
                      <div>
                        <h4 className="text-xl font-display font-black text-slate-900">¡Recibido con éxito!</h4>
                        <p className="text-xs text-slate-500 mt-1">Tu solicitud ya se encuentra en nuestro sistema. Te contactaremos en minutos.</p>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSimpleContact} className="space-y-4" id="footer-contact-form">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-500 mb-1.5">Nombre Completo</label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej. Don Antonio Ortega"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-500 mb-1.5">Teléfono Celular o Fijo</label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Ej. 0414-5551234"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-500 mb-1.5">Ubicación (Estado)</label>
                          <select
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] transition-all"
                          >
                            <option value="Portuguesa">Portuguesa (Acarigua, Turén)</option>
                            <option value="Guárico">Guárico (Calabozo, Chaguaramas)</option>
                            <option value="Barinas">Barinas (Sabaneta, Barinas)</option>
                            <option value="Cojedes">Cojedes (San Carlos)</option>
                            <option value="Lara">Lara (El Tocuyo, Carora)</option>
                            <option value="Yaracuy">Yaracuy (San Felipe)</option>
                            <option value="Anzoátegui">Anzoátegui (Llanos Orientales)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-mono font-bold text-slate-500 mb-1.5">Maquinaria de Interés</label>
                          <select
                            value={interestId}
                            onChange={(e) => setInterestId(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-[#004B23] transition-all"
                          >
                            {MACHINERY_DATA.map((machine) => (
                              <option key={machine.id} value={machine.id}>
                                {machine.name} - ({machine.power})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full bg-[#004B23] hover:bg-[#00381a] text-white py-3 rounded-xl text-xs font-black font-mono uppercase tracking-widest transition-all shadow-md transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>Solicitar Asesoría de Campo</span>
                        </button>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Industrial Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-white" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="footer-inner-layout">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-800 pb-12 mb-12">
            
            {/* Branding Column */}
            <div className="md:col-span-4 space-y-4" id="footer-col-1">
              <div className="flex items-center cursor-pointer" onClick={() => onNavClick('inicio')}>
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/equipazoapp.firebasestorage.app/o/Bernardin%2Fbernardin.png?alt=media" 
                  alt="Bernardin Logo" 
                  className="w-auto h-11 object-contain hover:brightness-110 transition-all font-sans"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <p className="text-xs text-slate-400 leading-relaxed">
                Trayendo durabilidad estructural y rendimiento de cosecha desde 1925. Representación oficial en la República Bolivariana de Venezuela para el impulso definitivo de nuestra soberanía agroalimentaria.
              </p>

              {/* Instagram & Whatsapp links */}
              <div className="flex items-center space-x-3 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-700 hover:border-slate-600 rounded-xl flex items-center justify-center transition-all transform hover:-translate-y-0.5"
                  title="Síguenos en Instagram"
                  id="instagram-social-link"
                >
                  <Instagram className="w-5 h-5 fill-current" />
                </a>
                
                <a
                  href="https://wa.me/584145551234"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 hover:border-slate-600 rounded-xl flex items-center justify-center transition-all transform hover:-translate-y-0.5"
                  title="Chatea por WhatsApp"
                  id="whatsapp-social-link"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                </a>

                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">@BernardinVzla</span>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="md:col-span-3 space-y-4" id="footer-col-2">
              <h5 className="text-xs font-mono font-black uppercase tracking-wider text-emerald-400">
                Secciones
              </h5>
              <ul className="space-y-3.5 text-xs text-slate-400">
                <li><button onClick={() => onNavClick('inicio')} className="hover:text-white transition-colors cursor-pointer block">Inicio del Campo</button></li>
                <li><button onClick={() => onNavClick('maquinaria')} className="hover:text-white transition-colors cursor-pointer block">Catálogo de Maquinaria</button></li>
                <li><button onClick={() => onNavClick('soporte')} className="hover:text-white transition-colors cursor-pointer block">Repuestos Originales</button></li>
                <li><button onClick={() => onNavClick('nosotros')} className="hover:text-white transition-colors cursor-pointer block">Nosotros</button></li>
                <li><button onClick={() => onNavClick('contacto')} className="hover:text-white transition-colors cursor-pointer block">Formulario del Productor</button></li>
              </ul>
            </div>

            {/* Locations Directory Summary */}
            <div className="md:col-span-5 space-y-4" id="footer-col-3">
              <h5 className="text-xs font-mono font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                <Building className="w-4 h-4" /> Sedes de Concesionarios
              </h5>
              <div className="space-y-3.5 text-xs text-slate-400">
                {DEALER_BRANCHES.map((b) => (
                  <div key={b.id} className="flex items-start space-x-2 p-2 bg-slate-800/30 rounded-lg border border-slate-800/70">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">{b.city}</span>
                      <span className="text-slate-400 block text-[11px] leading-tight">{b.address}</span>
                      <span className="text-slate-500 font-sans font-bold text-[10px] block mt-1">Telf: {b.phone}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Copyright details */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-sans font-medium" id="footer-copyright-note">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} Bernardin Venezuela. Todos los derechos reservados.
            </p>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <span className="flex items-center gap-1"><Activity className="w-3.5 h-3.5 text-emerald-400" /> Servidor Nacional Activo</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400"><Globe className="w-3.5 h-3.5" /> Acarigua - Portuguesa</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
