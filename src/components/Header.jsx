import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, Building, Download } from 'lucide-react';

const Header = () => {
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 md:p-8 header-compact">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 compact-layout">
          {/* Photo de profil */}
          <div className="flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
              alt="Photo de profil"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white shadow-lg object-cover"
            />
          </div>
          
          {/* Informations principales */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold mb-1">Raveloson Levy</h1>
            <h2 className="text-lg md:text-xl font-light mb-3 text-blue-100">
              Expert en Microsoft Power BI et Microsoft Excel
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-blue-50 max-w-2xl text-print-sm">
              Passionné de données, d'analyse et de communication, j'aide les autres à mettre à jour 
              leurs compétences, ou à acquérir de nouvelles compétences. J'accompagne régulièrement 
              près de plus de 300 personnes par an.
            </p>
            
            {/* Coordonnées */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 text-xs mb-3 text-print-xs">
              <div className="flex items-center gap-1">
                <Mail size={12} className="icon-small" />
                <span>responsable@numerika.center</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone size={12} className="icon-small" />
                <span>+261 34 79 719 45</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={12} className="icon-small" />
                <span>II N 60 A Analamahitsy 101 Antananarivo, Madagascar</span>
              </div>
            </div>
            
            {/* Bouton Export PDF */}
            <div className="flex justify-center md:justify-start mb-3">
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 bg-white text-primary-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg print:hidden text-sm"
              >
                <Download size={16} />
                <span>Télécharger en PDF</span>
              </button>
            </div>
            
            {/* Liens professionnels */}
            <div className="flex justify-center md:justify-start gap-2">
              <a href="#" className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg hover:bg-white/30 transition-colors print:hidden text-xs">
                <Building size={12} />
                <span>Numerika</span>
              </a>
              <a href="#" className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg hover:bg-white/30 transition-colors print:hidden text-xs">
                <Globe size={12} />
                <span>Formafusion</span>
              </a>
              <a href="#" className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg hover:bg-white/30 transition-colors print:hidden text-xs">
                <Linkedin size={12} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
