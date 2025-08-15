import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Users, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { mockStats } from '../data/mock';

const Hero = () => {
  return (
    <section id="accueil" className="relative min-h-screen bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-amber-300 rounded-full opacity-15 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-amber-400 rounded-full opacity-10 animate-bounce"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium">
                🏆 #1 Agence Web Hôtelière en Afrique de l'Ouest
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-amber-900">Créateurs de</span>
                <br />
                <span className="bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                  Sites Web Hôteliers
                </span>
                <br />
                <span className="text-amber-800">de Luxe</span>
              </h1>
              
              <p className="text-xl text-amber-700 leading-relaxed max-w-2xl">
                Transformez votre hôtel en destination digitale premium. Nous créons des expériences web exceptionnelles qui augmentent vos réservations directes et valorisent votre marque.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  Démarrer Votre Projet
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              
              <Link to="/portfolio">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
                >
                  Voir Nos Réalisations
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <span className="text-amber-700 font-medium">4.9/5 satisfaction client</span>
              </div>
              <div className="text-amber-600">•</div>
              <div className="text-amber-700 font-medium">50+ hôtels accompagnés</div>
            </div>
          </div>

          {/* Right Content - Stats & Visual */}
          <div className="relative">
            {/* Main decorative card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-amber-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-200 to-transparent rounded-full opacity-50"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">
                  Nos Résultats Parlent
                </h3>
                
                <div className="grid grid-cols-2 gap-6">
                  {mockStats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                        {stat.icon === 'Building' && <Award className="w-8 h-8 text-white" />}
                        {stat.icon === 'Globe' && <TrendingUp className="w-8 h-8 text-white" />}
                        {stat.icon === 'Calendar' && <Users className="w-8 h-8 text-white" />}
                        {stat.icon === 'Star' && <Star className="w-8 h-8 text-white" />}
                      </div>
                      <div className="text-3xl font-bold text-amber-900 mb-1">{stat.value}</div>
                      <div className="text-sm text-amber-600 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 bg-amber-400 text-white p-4 rounded-2xl shadow-lg animate-bounce">
              <Award className="w-8 h-8" />
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-amber-600 text-white p-3 rounded-full shadow-lg animate-pulse">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" fill="none" className="w-full h-20">
          <path
            d="M0,120L48,110C96,100,192,80,288,80C384,80,480,100,576,105C672,110,768,100,864,85C960,70,1056,50,1152,45L1200,40L1200,120L1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;