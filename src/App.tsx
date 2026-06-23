/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MachineryCatalog from './components/MachineryCatalog';
import TechnicalSupport from './components/TechnicalSupport';
import Testimonials from './components/Testimonials';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';
import { DEALER_BRANCHES } from './data/machineryData';
import { ShieldCheck, Info, Sparkles, MessageSquare, ArrowUp } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteMachineId, setQuoteMachineId] = useState('');
  const [showProgressAlert, setShowProgressAlert] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show Back to Top and update active section
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Dynamic Section Highlighting based on viewport boundaries
      const sections = ['inicio', 'maquinaria', 'soporte', 'nosotros', 'contacto'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleOpenQuote = (machineId: string = '') => {
    setQuoteMachineId(machineId);
    setShowQuoteModal(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-[#FFCC00] selection:text-emerald-950" id="venezuela-agro-root">
      
      {/* Header element */}
      <Header 
        onNavClick={handleNavClick} 
        activeSection={activeSection} 
        onOpenQuote={handleOpenQuote}
        branches={DEALER_BRANCHES}
      />

      {/* Hero Intro */}
      <Hero 
        onExploreCatalog={() => handleNavClick('maquinaria')} 
        onOpenQuote={() => handleOpenQuote('')}
      />

      {/* The Bernardin Machinery Catalog */}
      <MachineryCatalog onOpenQuote={handleOpenQuote} />

      {/* Technical Support and Dealer networks */}
      <TechnicalSupport />

      {/* User reviews and farmer success cases */}
      <Testimonials />

      {/* Integrated Footer and contacting */}
      <Footer 
        onNavClick={handleNavClick} 
        onOpenQuote={handleOpenQuote} 
      />

      {/* The Full Quote wizard Slide-over */}
      <QuoteForm 
        isOpen={showQuoteModal} 
        onClose={() => setShowQuoteModal(false)}
        preselectedMachineId={quoteMachineId}
      />

      {/* Scroll to Top Floating action button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-50 bg-[#004B23] hover:bg-[#003c1c] text-white p-3.5 rounded-full shadow-2xl transition-all transform hover:scale-105"
          title="Subir de nivel"
          id="btn-scroll-to-top"
        >
          <ArrowUp className="w-5 h-5 animate-pulse" />
        </button>
      )}

    </div>
  );
}
