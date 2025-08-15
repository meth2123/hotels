import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  Facebook, 
  Instagram,
  Twitter,
  ExternalLink,
  Heart,
  Globe
} from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-900 to-amber-800 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent"></div>
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full opacity-20"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full opacity-15"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-amber-800 font-bold text-xl">
                CM
              </div>
              <div>
                <h3 className="text-xl font-bold">CM Web Designer</h3>
                <p className="text-amber-200 text-sm">Créateurs de Sites Web Hôteliers</p>
              </div>
            </div>
            
            <p className="text-amber-100 leading-relaxed mb-6">
              Agence spécialisée dans la création de sites web premium pour l'hôtellerie de luxe 
              en Afrique et en Europe. Nous transformons votre vision en expérience digitale exceptionnelle.
            </p>
            
            <div className="flex space-x-4">
              <Button size="sm" variant="ghost" className="text-white hover:bg-amber-700 p-2">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-amber-700 p-2">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-amber-700 p-2">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button size="sm" variant="ghost" className="text-white hover:bg-amber-700 p-2">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-100">Nos Services</h4>
            <ul className="space-y-3">
              {[
                'Création Site Web Hôtelier',
                'Système de Réservation',
                'Application Mobile',
                'Marketing Digital',
                'Maintenance & Support',
                'Formation & Consulting'
              ].map((service, index) => (
                <li key={index}>
                  <a 
                    href="/services" 
                    className="text-amber-200 hover:text-white transition-colors duration-300 text-sm flex items-center group"
                  >
                    <ExternalLink className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-100">Liens Rapides</h4>
            <ul className="space-y-3">
              {[
                { name: 'Accueil', href: '/' },
                { name: 'Portfolio', href: '/portfolio' },
                { name: 'Notre Équipe', href: '/about' },
                { name: 'Témoignages', href: '/testimonials' },
                { name: 'À Propos', href: '/about' },
                { name: 'Nos Services', href: '/services' }
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-amber-200 hover:text-white transition-colors duration-300 text-sm flex items-center group"
                  >
                    <ExternalLink className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-amber-100">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-300 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-amber-100 text-sm font-medium">Sénégal</p>
                  <p className="text-amber-200 text-sm">Dakar, Plateau</p>
                  <p className="text-amber-200 text-sm">Avenue Léopold Sédar Senghor</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <div>
                  <p className="text-amber-100 text-sm">+221 77 123 45 67</p>
                  <p className="text-amber-200 text-xs">Lun-Ven: 8h-18h (GMT)</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <div>
                  <p className="text-amber-100 text-sm">contact@cmwebdesigner.sn</p>
                  <p className="text-amber-200 text-xs">Réponse sous 24h</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-amber-300 flex-shrink-0" />
                <div>
                  <p className="text-amber-100 text-sm">Zones d'intervention</p>
                  <p className="text-amber-200 text-xs">Sénégal • France • Afrique de l'Ouest</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-amber-700 mt-12 pt-8">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-bold mb-4 text-amber-100">
              Restez Informé de Nos Actualités
            </h4>
            <p className="text-amber-200 mb-6">
              Recevez nos conseils experts, études de cas et tendances du digital hôtelier
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-amber-600 text-white placeholder-amber-300 focus:outline-none focus:border-amber-400 focus:bg-white/20 transition-all duration-300"
              />
              <Button className="bg-white text-amber-800 hover:bg-amber-100 px-6 py-3 rounded-full font-semibold transition-all duration-300">
                S'abonner
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-amber-700 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-amber-200 text-sm">
              <p>© 2024 CM Web Designer. Tous droits réservés.</p>
              <div className="flex space-x-4">
                <a href="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</a>
                <a href="/confidentialite" className="hover:text-white transition-colors">Confidentialité</a>
                <a href="/cgv" className="hover:text-white transition-colors">CGV</a>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-amber-200 text-sm">
              <span>Fait avec</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>à Dakar, Sénégal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;