import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  Calendar, 
  Smartphone, 
  TrendingUp, 
  Settings, 
  Users,
  ArrowRight,
  Check,
  Star,
  Phone,
  Mail
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { servicesAPI } from '../services/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await servicesAPI.getAll({ active_only: true });
      setServices(response.data);
    } catch (error) {
      console.error('Error loading services:', error);
      // Fallback to mock data if API fails
      const { mockServices } = await import('../data/mock');
      setServices(mockServices);
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = (iconName) => {
    const icons = {
      Globe: Globe,
      Calendar: Calendar,
      Smartphone: Smartphone,
      TrendingUp: TrendingUp,
      Settings: Settings,
      Users: Users
    };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="w-8 h-8" /> : <Globe className="w-8 h-8" />;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-8 h-8 bg-white rounded-full animate-ping"></div>
          </div>
          <p className="text-amber-800 font-medium">Chargement des services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-amber-100 to-transparent rounded-full opacity-30"></div>
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-tr from-amber-200 to-transparent rounded-full opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
              🎯 Nos Services
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              Services Premium pour
              <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                l'Hôtellerie de Luxe
              </span>
            </h1>
            
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              De la conception à la maintenance, nous accompagnons votre hôtel dans sa transformation digitale 
              avec des solutions sur mesure qui maximisent vos revenus directs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card 
                key={service.id} 
                className="group hover:shadow-2xl transition-all duration-500 border-2 border-amber-100 hover:border-amber-300 hover:-translate-y-2 bg-white relative overflow-hidden"
              >
                {/* Card background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      {getIcon(service.icon)}
                    </div>
                    <Badge variant="outline" className="text-amber-700 border-amber-300">
                      Premium
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-xl font-bold text-amber-900 mb-3 group-hover:text-amber-800 transition-colors">
                    {service.title}
                  </CardTitle>
                  
                  <p className="text-amber-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>

                <CardContent className="relative z-10">
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <span className="text-amber-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-amber-100">
                    <div className="text-lg font-bold text-amber-800">
                      {service.price}
                    </div>
                    <Link to="/contact">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 group-hover:translate-x-1 transition-all duration-300"
                      >
                        Devis gratuit
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Process Section */}
          <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200 mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-amber-900 mb-4">
                Notre Processus en 5 Étapes
              </h3>
              <p className="text-amber-700 text-lg">
                Une méthode éprouvée pour des résultats exceptionnels
              </p>
            </div>

            <div className="grid md:grid-cols-5 gap-6">
              {[
                { step: "01", title: "Consultation", desc: "Analyse de vos besoins et objectifs" },
                { step: "02", title: "Stratégie", desc: "Définition de la roadmap digitale" },
                { step: "03", title: "Design", desc: "Création de l'identité visuelle" },
                { step: "04", title: "Développement", desc: "Intégration technique avancée" },
                { step: "05", title: "Lancement", desc: "Mise en ligne et accompagnement" }
              ].map((process, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {process.step}
                  </div>
                  <h4 className="font-bold text-amber-900 mb-2">{process.title}</h4>
                  <p className="text-sm text-amber-600">{process.desc}</p>
                  
                  {index < 4 && (
                    <div className="hidden md:block absolute top-8 left-full w-full">
                      <div className="w-full h-0.5 bg-gradient-to-r from-amber-400 to-amber-600"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Packages */}
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-amber-900 mb-4">
              Forfaits Adaptés à Votre Budget
            </h3>
            <p className="text-amber-700 text-lg max-w-2xl mx-auto">
              Des solutions flexibles pour tous types d'établissements hôteliers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                name: "Essentiel",
                price: "1 500 000",
                period: "FCFA",
                description: "Parfait pour débuter votre présence digitale",
                features: [
                  "Site web vitrine responsive",
                  "5 pages optimisées",
                  "Galerie photos",
                  "Formulaire de contact",
                  "Optimisation SEO de base",
                  "Support 3 mois"
                ],
                popular: false
              },
              {
                name: "Professionnel",
                price: "2 800 000",
                period: "FCFA",
                description: "La solution complète pour hôtels ambitieux",
                features: [
                  "Site web complet + blog",
                  "Système de réservation",
                  "Intégration Channel Manager",
                  "Multilingue (3 langues)",
                  "Analytics avancées",
                  "Support 12 mois",
                  "Formation équipe"
                ],
                popular: true
              },
              {
                name: "Premium",
                price: "4 500 000",
                period: "FCFA",
                description: "L'excellence digitale pour hôtels de luxe",
                features: [
                  "Tout du forfait Professionnel",
                  "Application mobile",
                  "Concierge digital",
                  "Programme de fidélité",
                  "API personnalisées",
                  "Support prioritaire 24/7",
                  "Maintenance illimitée"
                ],
                popular: false
              }
            ].map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative border-2 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  pkg.popular 
                    ? 'border-amber-400 bg-gradient-to-br from-amber-50 to-white' 
                    : 'border-amber-200 hover:border-amber-300'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-amber-600 text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Populaire
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-amber-900 mb-2">
                    {pkg.name}
                  </CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-amber-800">{pkg.price}</span>
                    <span className="text-amber-600 ml-2">{pkg.period}</span>
                  </div>
                  <p className="text-amber-700">{pkg.description}</p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="text-amber-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to="/contact">
                    <Button 
                      className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                        pkg.popular
                          ? 'bg-amber-800 hover:bg-amber-900 text-white'
                          : 'bg-white border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white'
                      }`}
                    >
                      Choisir ce forfait
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-gray-50 rounded-3xl p-8 lg:p-12 mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-amber-900 mb-4">
                Questions Fréquentes
              </h3>
              <p className="text-amber-700 text-lg">
                Tout ce que vous devez savoir sur nos services
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  question: "Combien de temps prend un projet ?",
                  answer: "Un site vitrine prend 2-4 semaines, un site avec réservation 6-8 semaines, et un projet complet 8-12 semaines selon la complexité."
                },
                {
                  question: "Proposez-vous la maintenance ?",
                  answer: "Oui, nous offrons des contrats de maintenance incluant mises à jour, sauvegardes, support technique et optimisations continues."
                },
                {
                  question: "Les sites sont-ils optimisés mobile ?",
                  answer: "Absolument ! Tous nos sites sont responsive et optimisés pour mobile, tablette et desktop avec des performances excellentes."
                },
                {
                  question: "Intégrez-vous les systèmes PMS ?",
                  answer: "Oui, nous intégrons la plupart des PMS populaires (Opera, Protel, RoomMaster) et les plateformes comme Booking.com, Expedia."
                },
                {
                  question: "Offrez-vous la formation ?",
                  answer: "Nous formons votre équipe à l'utilisation du site, la gestion des réservations et les bonnes pratiques digitales hôtelières."
                },
                {
                  question: "Quels sont vos tarifs ?",
                  answer: "Nos tarifs varient selon les besoins. Contactez-nous pour un devis personnalisé adapté à votre budget et vos objectifs."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-lg border border-amber-100">
                  <h4 className="font-bold text-amber-900 mb-3">{faq.question}</h4>
                  <p className="text-amber-700 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200">
            <h3 className="text-3xl font-bold text-amber-900 mb-4">
              Prêt à Transformer Votre Hôtel ?
            </h3>
            <p className="text-amber-700 mb-8 max-w-2xl mx-auto text-lg">
              Contactez-nous aujourd'hui pour un audit gratuit de votre présence digitale 
              et découvrez comment nous pouvons booster vos réservations directes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  Consultation Gratuite
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                <Phone className="mr-2 w-5 h-5" />
                Appeler Maintenant
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;