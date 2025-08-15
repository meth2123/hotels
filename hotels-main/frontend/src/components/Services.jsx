import React from 'react';
import { 
  Globe, 
  Calendar, 
  Smartphone, 
  TrendingUp, 
  Settings, 
  Users,
  ArrowRight,
  Check
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { mockServices } from '../data/mock';

const Services = () => {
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

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-amber-100 to-transparent rounded-full opacity-30"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-tr from-amber-200 to-transparent rounded-full opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
            🎯 Nos Expertises
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
            Services Premium pour
            <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
              l'Hôtellerie de Luxe
            </span>
          </h2>
          
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            De la conception à la maintenance, nous accompagnons votre hôtel dans sa transformation digitale 
            avec des solutions sur mesure qui maximisent vos revenus.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {mockServices.map((service, index) => (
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
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 group-hover:translate-x-1 transition-all duration-300"
                  >
                    En savoir plus
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200">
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

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-amber-900 mb-4">
            Prêt à Transformer Votre Hôtel ?
          </h3>
          <p className="text-amber-700 mb-8 max-w-2xl mx-auto">
            Contactez-nous aujourd'hui pour un audit gratuit de votre présence digitale 
            et découvrez comment nous pouvons booster vos réservations directes.
          </p>
          <Button 
            size="lg" 
            className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            Consultation Gratuite
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;