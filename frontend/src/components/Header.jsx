import React, { useState } from 'react';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-[#F6E7C1] to-[#D4AF37] shadow-xl relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 py-4 relative z-10">
        {/* Top bar */}
        <div className="flex justify-between items-center text-sm text-amber-800 mb-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+221 77 123 45 67</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>contact@cmwebdesigner.sn</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>Sénégal | France | Afrique</span>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-amber-800 rounded-full flex items-center justify-center text-white font-bold text-xl">
              CM
            </div>
            <div>
              <h1 className="text-2xl font-bold text-amber-900">CM Web Designer</h1>
              <p className="text-sm text-amber-700">Créateurs de Sites Web Hôteliers</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#accueil" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
              Accueil
            </a>
            <a href="#services" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
              Services
            </a>
            <a href="#portfolio" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
              Portfolio
            </a>
            <a href="#equipe" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
              Équipe
            </a>
            <a href="#temoignages" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
              Témoignages
            </a>
            <a href="#contact" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
              Contact
            </a>
            <Button className="bg-amber-800 hover:bg-amber-900 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105">
              Devis Gratuit
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-amber-800 hover:text-amber-900 transition-colors duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-amber-300 pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#accueil" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
                Accueil
              </a>
              <a href="#services" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
                Services
              </a>
              <a href="#portfolio" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
                Portfolio
              </a>
              <a href="#equipe" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
                Équipe
              </a>
              <a href="#temoignages" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
                Témoignages
              </a>
              <a href="#contact" className="text-amber-800 hover:text-amber-900 font-medium transition-colors duration-300">
                Contact
              </a>
              <Button className="bg-amber-800 hover:bg-amber-900 text-white px-6 py-2 rounded-full transition-all duration-300 w-fit">
                Devis Gratuit
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;