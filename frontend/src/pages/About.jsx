import React from 'react';
import { Award, Target, Users, TrendingUp, Mail, Phone, Linkedin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockTeam } from '../data/mock';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-amber-100 to-transparent rounded-full opacity-30"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-tr from-amber-200 to-transparent rounded-full opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
              🏢 À Propos de Nous
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              L'Histoire de
              <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                CM Web Designer
              </span>
            </h1>
            
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Depuis 2017, nous accompagnons l'hôtellerie africaine et européenne dans sa transformation 
              digitale avec des solutions web sur mesure qui génèrent des résultats concrets.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-amber-900">Notre Mission</h2>
              <p className="text-amber-700 leading-relaxed text-lg">
                Nous croyons que chaque hôtel mérite une présence digitale exceptionnelle qui 
                reflète son standing et maximise ses revenus directs. Notre expertise unique 
                du marché africain et européen nous permet de créer des solutions adaptées 
                aux spécificités locales.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900 mb-2">Vision Stratégique</h3>
                    <p className="text-amber-700">
                      Transformer l'hôtellerie africaine en destinations digitales de premier plan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900 mb-2">Excellence Technique</h3>
                    <p className="text-amber-700">
                      Des solutions technologiques avancées adaptées aux besoins spécifiques de chaque client
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900 mb-2">Résultats Mesurables</h3>
                    <p className="text-amber-700">
                      Nous nous engageons sur des KPIs concrets : taux de conversion, réservations directes
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-amber-200">
                <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">
                  Nos Chiffres Clés
                </h3>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-amber-600 mb-2">50+</div>
                    <div className="text-amber-700 text-sm">Hôtels Accompagnés</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-amber-600 mb-2">8</div>
                    <div className="text-amber-700 text-sm">Pays Couverts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-amber-600 mb-2">7</div>
                    <div className="text-amber-700 text-sm">Années d'Expérience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-amber-600 mb-2">98%</div>
                    <div className="text-amber-700 text-sm">Satisfaction Client</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
              👥 Notre Équipe
            </Badge>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              Les Experts Derrière
              <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                Votre Succès
              </span>
            </h2>
            
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Une équipe passionnée qui combine expertise technique, créativité et connaissance 
              approfondie du secteur hôtelier africain et européen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-16">
            {mockTeam.map((member, index) => (
              <Card 
                key={member.id} 
                className="group hover:shadow-2xl transition-all duration-500 border-2 border-amber-100 hover:border-amber-300 bg-white relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardContent className="p-8 relative z-10">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-amber-200 group-hover:border-amber-400 transition-colors duration-300">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white shadow-lg">
                        <Award className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-amber-900 mb-2 group-hover:text-amber-800 transition-colors">
                      {member.name}
                    </h3>
                    
                    <Badge className="bg-amber-100 text-amber-800 border-amber-300 mb-4 px-3 py-1">
                      {member.position}
                    </Badge>
                    
                    <p className="text-amber-700 leading-relaxed mb-6 max-w-sm">
                      {member.bio}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6 justify-center">
                      {member.skills.map((skill, idx) => (
                        <Badge 
                          key={idx} 
                          variant="outline" 
                          className="text-amber-700 border-amber-300 hover:bg-amber-50 text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex space-x-3">
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-amber-300 text-amber-700 hover:bg-amber-50 px-3 py-2"
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-amber-300 text-amber-700 hover:bg-amber-50 px-3 py-2"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Appeler
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="border-amber-300 text-amber-700 hover:bg-amber-50 px-3 py-2"
                      >
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Values Section */}
          <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-amber-900 mb-4">
                Nos Valeurs & Engagement
              </h3>
              <p className="text-amber-700 text-lg max-w-2xl mx-auto">
                Ce qui nous guide dans chaque projet et chaque relation client
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white rounded-2xl p-6 border border-amber-200">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl">
                  🎯
                </div>
                <h4 className="text-xl font-bold text-amber-900 mb-3">Excellence</h4>
                <p className="text-amber-700">
                  Nous visons l'excellence dans chaque détail, de la conception à la livraison, 
                  pour dépasser les attentes de nos clients hôteliers.
                </p>
              </div>

              <div className="text-center bg-white rounded-2xl p-6 border border-amber-200">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl">
                  🤝
                </div>
                <h4 className="text-xl font-bold text-amber-900 mb-3">Partenariat</h4>
                <p className="text-amber-700">
                  Nous considérons chaque client comme un partenaire à long terme, 
                  partageant leurs succès et les accompagnant dans leur croissance.
                </p>
              </div>

              <div className="text-center bg-white rounded-2xl p-6 border border-amber-200">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl">
                  🚀
                </div>
                <h4 className="text-xl font-bold text-amber-900 mb-3">Innovation</h4>
                <p className="text-amber-700">
                  Nous intégrons les dernières technologies et tendances pour créer 
                  des solutions innovantes qui génèrent des résultats mesurables.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-amber-900 mb-4">
              Vous Partagez Notre Vision ?
            </h3>
            <p className="text-amber-700 mb-8 max-w-2xl mx-auto">
              Nous recherchons toujours des talents passionnés pour rejoindre notre équipe 
              et contribuer au développement digital de l'hôtellerie africaine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Rejoindre l'Équipe
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                Découvrir Nos Valeurs
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;