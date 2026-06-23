import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MACHINERY_DATA } from '../data/machineryData';
import { X, ShieldCheck, Mail, Phone, User, Send, CreditCard } from 'lucide-react';

interface QuoteFormProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedMachineId?: string;
}

const CATEGORY_NAMES: Record<string, string> = {
  pulverizadoras: '💧 Pulverización',
  fertilizadoras: '🌱 Fertilización',
  segadoras: '🌾 Segadoras de Pastos',
  forrajes: '🍂 Línea de Forrajes',
  procesadoras: '🌽 Moledoras y Procesadoras ABA',
  rastras: '⛰️ Rastras y Niveladoras de Terreno'
};

const PAYMENT_METHODS = [
  { id: 'ZELLE', name: 'Zelle', desc: 'Transferencia USA sin comisión' },
  { id: 'Dólares', name: 'Dólares (Efectivo/Ref)', desc: 'Pago directo en concesionario o cuenta' },
  { id: 'Visa o Mastercard', name: 'Visa / Mastercard', desc: 'Tarjeta de crédito o débito internacional' },
  { id: 'USDT', name: 'USDT (Cripto)', desc: 'Billetera digital / Binance Pay' }
];

export default function QuoteForm({ isOpen, onClose, preselectedMachineId = '' }: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState('Portuguesa');

  // Hierarchy state managers
  const [category, setCategory] = useState('pulverizadoras');
  const [machineId, setMachineId] = useState(MACHINERY_DATA[0].id);
  const [variantIndex, setVariantIndex] = useState(0);

  const [paymentMethod, setPaymentMethod] = useState<'ZELLE' | 'Dólares' | 'Visa o Mastercard' | 'USDT'>('ZELLE');
  const [submitted, setSubmitted] = useState(false);

  // Extract unique categories from the machinery list
  const uniqueCategories = Array.from(new Set(MACHINERY_DATA.map(m => m.category || 'pulverizadoras')));

  // Sync state if preselectedMachineId changes/arrives
  React.useEffect(() => {
    if (preselectedMachineId) {
      const found = MACHINERY_DATA.find(m => m.id === preselectedMachineId);
      if (found) {
        setCategory(found.category);
        setMachineId(found.id);
        setVariantIndex(0);
      }
    } else {
      // Initialize with first available machine
      const firstMachine = MACHINERY_DATA[0];
      if (firstMachine) {
        setCategory(firstMachine.category);
        setMachineId(firstMachine.id);
        setVariantIndex(0);
      }
    }
  }, [preselectedMachineId, isOpen]);

  // Sub-filtered machines list
  const filteredMachines = MACHINERY_DATA.filter(m => m.category === category);

  // Handle Category adjustment
  const handleCategoryChange = (newCat: string) => {
    setCategory(newCat);
    const machines = MACHINERY_DATA.filter(m => m.category === newCat);
    if (machines.length > 0) {
      setMachineId(machines[0].id);
    }
    setVariantIndex(0);
  };

  // Handle Machine adjustment
  const handleMachineChange = (newMachineId: string) => {
    setMachineId(newMachineId);
    setVariantIndex(0);
  };

  const selectedMachine = MACHINERY_DATA.find(m => m.id === machineId) || MACHINERY_DATA[0];
  const availableVariants = selectedMachine?.priceVariants || [];
  const selectedVariant = availableVariants[variantIndex] || (availableVariants.length > 0 ? availableVariants[0] : { name: 'Estándar', price: '50.000,00' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && phone) {
      setSubmitted(true);
      setTimeout(() => {
        const text = encodeURIComponent(
          `¡Hola Bernardin Venezuela! He completado una Solicitud de Adquisición:\n` +
          `- Nombre: ${name}\n` +
          `- Ubicación: Estado ${state}\n` +
          `- Teléfono WhatsApp: ${phone}\n` +
          `- Correo: ${email}\n\n` +
          `**Detalles de Maquinaria Solicitada:**\n` +
          `- Categoría: ${CATEGORY_NAMES[category] || category}\n` +
          `- Maquinaria: ${selectedMachine.name}\n` +
          `- Variante/Configuración: ${selectedVariant ? selectedVariant.name : 'Estándar'}\n` +
          `- Método de Pago Seleccionado: ${paymentMethod}\n` +
          `- Monto Total Referencial: $${selectedVariant ? selectedVariant.price : '50.000'} USD`
        );
        window.open(`https://wa.me/584145551234?text=${text}`, '_blank');
        
        // Reset and close
        setSubmitted(false);
        onClose();
        setName('');
        setEmail('');
        setPhone('');
      }, 1800);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop element */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          {/* Form Modal Body */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-300 z-10 font-sans"
            id="quote-wizard-modal"
          >
            {/* Header branding */}
            <div className="bg-[#004B23] text-white p-6 sm:p-8 flex items-center justify-between border-b border-emerald-600 shrink-0">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/equipazoapp.firebasestorage.app/o/Bernardin%2Fbernardin.png?alt=media" 
                  alt="Bernardin Logo" 
                  className="w-auto h-10 object-contain brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-[10px] uppercase font-sans tracking-widest text-[#FFCC00] font-black">SOLICITUD DE ADQUISICIÓN</span>
                  <h3 className="text-xl sm:text-2xl font-sans font-black tracking-tight mt-0.5">Plan de Inversión Tecnológica</h3>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white bg-white/15 hover:bg-white/20 rounded-full p-2 cursor-pointer transition-colors"
                aria-label="Cerrar solicitud"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable multi-layout splits */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-50">
              {submitted ? (
                <div className="lg:col-span-12 text-center py-16 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-sans font-black text-slate-900">¡Plan de Adquisición Procesado con Éxito!</h4>
                    <p className="text-sm text-slate-500 mt-2 font-sans">Estamos conectándote con el representante regional del estado para finiquitar la cotización formal en WhatsApp...</p>
                  </div>
                  <div className="text-xs text-slate-400 font-sans font-bold italic animate-pulse">Abriendo conexión segura con Bernardin Acarigua...</div>
                </div>
              ) : (
                <>
                  {/* Left Column: Form Info capturing */}
                  <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4" id="producer-quote-fields-form">
                    <h4 className="text-sm uppercase tracking-wider font-sans font-black text-slate-500 border-b border-slate-200 pb-2">
                      1. DATOS DEL PRODUCTOR Y CONFIGURADOR DE MAQUINARIA
                    </h4>

                    {/* Producer details fields */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-sans font-extrabold text-slate-600 mb-1">Nombre y Apellido o Razón Social</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-3.5 text-slate-400"><User className="w-4 h-4" /></span>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej. Don Antonio Rodríguez"
                            className="w-full bg-white border border-slate-200 rounded-xl p-3 pl-10 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23] transition-all focus:ring-1 focus:ring-[#004B23]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase font-sans font-extrabold text-slate-600 mb-1">Correo de Contacto</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-3.5 text-slate-400"><Mail className="w-4 h-4" /></span>
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="antonio@finca.com"
                              className="w-full bg-white border border-slate-200 rounded-xl p-3 pl-10 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23] transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase font-sans font-extrabold text-slate-600 mb-1">Número de WhatsApp (Celular)</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-3.5 text-slate-400"><Phone className="w-4 h-4" /></span>
                            <input
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="Ej. 04245558899"
                              className="w-full bg-white border border-slate-200 rounded-xl p-3 pl-10 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23] transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Modular dropdown selectors matching hierarchical specifications */}
                      <div className="pt-2 border-t border-slate-100 space-y-3.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] uppercase font-sans font-extrabold text-slate-600 mb-1">Estado (Ubicación de Unidad)</label>
                            <select
                              value={state}
                              onChange={(e) => setState(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23] transition-all"
                            >
                              <option value="Portuguesa">Portuguesa (Acarigua/Turén)</option>
                              <option value="Guárico">Guárico (Calabozo/El Sombrero)</option>
                              <option value="Barinas">Barinas (Barinas/Sabaneta)</option>
                              <option value="Cojedes">Cojedes (San Carlos)</option>
                              <option value="Lara">Lara (El Tocuyo/Quíbor)</option>
                              <option value="Yaracuy">Yaracuy</option>
                              <option value="Anzoátegui">Anzoátegui (Llanos Orientales)</option>
                              <option value="Monagas">Monagas</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-sans font-extrabold text-[#004B23] mb-1">1. Seleccionar Categoría</label>
                            <select
                              value={category}
                              onChange={(e) => handleCategoryChange(e.target.value)}
                              className="w-full bg-white border border-emerald-100 rounded-xl p-3 text-xs text-slate-800 font-sans font-bold focus:outline-none focus:border-[#004B23] transition-all"
                            >
                              {uniqueCategories.map((cat) => (
                                <option key={cat} value={cat}>
                                  {CATEGORY_NAMES[cat] || cat.toUpperCase()}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] uppercase font-sans font-extrabold text-[#004B23] mb-1">2. Maquinaria de Interés</label>
                            <select
                              value={machineId}
                              onChange={(e) => handleMachineChange(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-800 font-sans focus:outline-none focus:border-[#004B23] transition-all"
                            >
                              {filteredMachines.map((m) => (
                                <option key={m.id} value={m.id}>
                                  {m.name}
                                </option>
                              ))}
                              {filteredMachines.length === 0 && (
                                <option>No hay maquinaria disponible</option>
                              )}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-sans font-extrabold text-[#004B23] mb-1">3. Variante Específica</label>
                            <select
                              value={variantIndex}
                              onChange={(e) => setVariantIndex(parseInt(e.target.value) || 0)}
                              className="w-full bg-[#FFCC00]/5 border border-[#FFCC00]/40 rounded-xl p-3 text-xs text-slate-800 font-sans font-bold focus:outline-none focus:border-[#004B23] transition-all"
                            >
                              {availableVariants.map((v, idx) => (
                                <option key={idx} value={idx}>
                                  {v.name} (USD {v.price})
                                </option>
                              ))}
                              {availableVariants.length === 0 && (
                                <option value={0}>Modelo Estándar</option>
                              )}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#004B23] hover:bg-[#00381a] text-white py-4 rounded-xl text-xs font-black font-sans uppercase tracking-widest transition-all shadow-md transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 mt-6 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Proceder a WhatsApp para Cierre Oficial</span>
                    </button>
                  </form>

                  {/* Right Column: Clean Premium Simulator */}
                  <div className="lg:col-span-5 space-y-5" id="producer-quote-simulation">
                    <h4 className="text-sm uppercase tracking-wider font-sans font-black text-slate-500 border-b border-slate-200 pb-2">
                      2. CONDICIONES Y LISTA DE PRECIOS
                    </h4>

                    <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 relative overflow-hidden shadow-inner space-y-4">
                      {/* Sub-atmospheric blur background */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#004B23]/15 rounded-full blur-xl" />

                      {/* Displaying payment methods as a visually appealing action grid */}
                      <div>
                        <span className="block text-[10px] uppercase font-sans font-extrabold tracking-wider text-slate-400 mb-2.5">
                          Selección de Método de Pago:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {PAYMENT_METHODS.map((method) => (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => setPaymentMethod(method.id as any)}
                              className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between ${
                                paymentMethod === method.id
                                  ? 'bg-[#FFCC00] border-[#FFCC00] text-emerald-950 font-black'
                                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                              }`}
                            >
                              <span className="font-sans text-[11px] uppercase tracking-wide font-black block">{method.name}</span>
                              <span className={`text-[9px] leading-tight mt-1 block ${paymentMethod === method.id ? 'text-emerald-900' : 'text-slate-400'}`}>
                                {method.desc}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Total cost details box */}
                      <div className="pt-4 border-t border-slate-800 space-y-3">
                        <div className="flex justify-between items-start text-xs gap-3">
                          <span className="text-slate-400 font-sans">Modelo Base:</span>
                          <span className="font-extrabold text-white text-right font-sans">{selectedMachine.name}</span>
                        </div>
                        {selectedVariant && (
                          <div className="flex justify-between items-start text-xs gap-3">
                            <span className="text-slate-400 font-sans">Variante Elegida:</span>
                            <span className="font-extrabold text-slate-300 text-right font-sans">{selectedVariant.name}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-400 font-sans">Forma de Pago:</span>
                          <span className="font-black text-[#FFCC00] font-sans uppercase">{paymentMethod}</span>
                        </div>

                        {/* Total Highlight Row */}
                        <div className="bg-gradient-to-r from-emerald-950 to-slate-950 p-4 rounded-xl border border-emerald-900/40 mt-2">
                          <span className="block text-slate-300 font-sans text-[10px] uppercase font-black tracking-widest text-[#FFCC00] mb-0.5">
                            Monto Total de Referencia:
                          </span>
                          <span className="font-black text-white font-sans text-2xl tracking-tighter">
                            ${selectedVariant ? selectedVariant.price : '50.000'} USD
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 pt-1 text-[9.5px] text-slate-500 text-center font-sans tracking-wide">
                        ✍️ El financiamiento definitivo se acuerda presencialmente en el concesionario.
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Sticky close block */}
            <div className="bg-slate-100 p-4 border-t border-slate-200 flex justify-end shrink-0">
              <button
                onClick={onClose}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 py-2.5 px-6 rounded-xl font-bold font-sans text-xs uppercase cursor-pointer"
              >
                Cerrar Simulación
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
