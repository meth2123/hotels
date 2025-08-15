import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Globe, LogIn, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const handleLogout = () => {
    logout();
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
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-amber-800 rounded-full flex items-center justify-center text-white font-bold text-xl">
              CM
            </div>
            <div>
              <h1 className="text-2xl font-bold text-amber-900">CM Web Designer</h1>
              <p className="text-sm text-amber-700">Créateurs de Sites Web Hôteliers</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors duration-300 ${
                isActive('/') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
              }`}
            >
              Accueil
            </Link>
            <Link 
              to="/about" 
              className={`font-medium transition-colors duration-300 ${
                isActive('/about') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
              }`}
            >
              À Propos
            </Link>
            <Link 
              to="/services" 
              className={`font-medium transition-colors duration-300 ${
                isActive('/services') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'  
              }`}
            >
              Services
            </Link>
            <Link 
              to="/portfolio" 
              className={`font-medium transition-colors duration-300 ${
                isActive('/portfolio') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
              }`}
            >
              Portfolio
            </Link>
            <Link 
              to="/testimonials" 
              className={`font-medium transition-colors duration-300 ${
                isActive('/testimonials') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
              }`}
            >
              Témoignages
            </Link>
            <Link 
              to="/contact" 
              className={`font-medium transition-colors duration-300 ${
                isActive('/contact') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
              }`}
            >
              Contact
            </Link>
            <Link to="/contact">
              <Button className="bg-amber-800 hover:bg-amber-900 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105">
                Devis Gratuit
              </Button>
            </Link>
            
            {/* Authentication Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/admin"
                  className="flex items-center space-x-2 text-amber-800 hover:text-amber-900 transition-colors duration-300"
                >
                  <User className="w-4 h-4" />
                  <span>{user?.username || 'Admin'}</span>
                </Link>
                <Button 
                  onClick={handleLogout}
                  variant="outline"
                  className="border-amber-300 text-amber-800 hover:bg-amber-50 px-4 py-2 rounded-full transition-all duration-300"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button 
                  variant="outline"
                  className="border-amber-300 text-amber-800 hover:bg-amber-50 px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Connexion
                </Button>
              </Link>
            )}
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
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-300 ${
                  isActive('/') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                Accueil
              </Link>
              <Link 
                to="/about" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-300 ${
                  isActive('/about') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                À Propos
              </Link>
              <Link 
                to="/services" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-300 ${
                  isActive('/services') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                Services
              </Link>
              <Link 
                to="/portfolio" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-300 ${
                  isActive('/portfolio') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                Portfolio
              </Link>
              <Link 
                to="/testimonials" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-300 ${
                  isActive('/testimonials') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                Témoignages
              </Link>
              <Link 
                to="/contact" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-300 ${
                  isActive('/contact') ? 'text-amber-900 font-bold' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                Contact
              </Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                <Button className="bg-amber-800 hover:bg-amber-900 text-white px-6 py-2 rounded-full transition-all duration-300 w-fit">
                  Devis Gratuit
                </Button>
              </Link>
              
              {/* Mobile Authentication Buttons */}
              {isAuthenticated ? (
                <div className="flex flex-col space-y-4 pt-4 border-t border-amber-300">
                  <Link 
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-amber-800 hover:text-amber-900 transition-colors duration-300"
                  >
                    <User className="w-4 h-4" />
                    <span>{user?.username || 'Admin'}</span>
                  </Link>
                  <Button 
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    variant="outline"
                    className="border-amber-300 text-amber-800 hover:bg-amber-50 px-4 py-2 rounded-full transition-all duration-300 w-fit"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Déconnexion
                  </Button>
                </div>
              ) : (
                <div className="pt-4 border-t border-amber-300">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button 
                      variant="outline"
                      className="border-amber-300 text-amber-800 hover:bg-amber-50 px-6 py-2 rounded-full transition-all duration-300 w-fit"
                    >
                      <LogIn className="w-4 h-4 mr-2" />
                      Connexion
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;