import React from 'react';
import { Linkedin, Mail, Phone, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { mockTeam } from '../data/mock';

const Team = () => {
  return (
    <section id="equipe" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-amber-100 to-transparent rounded-full opacity-30"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-tr from-amber-200 to-transparent rounded-full opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
            👥 Notre Équipe
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
            Les Experts Derrière
            <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
              CM Web Designer
            </span>
          </h2>
          
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            Une équipe passionnée et expérimentée qui combine créativité, expertise technique 
            et connaissance approfondie du secteur hôtelier africain et européen.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {mockTeam.map((member, index) => (
            <Card 
              key={member.id} 
              className="group hover:shadow-2xl transition-all duration-500 border-2 border-amber-100 hover:border-amber-300 bg-white relative overflow-hidden"
            >
              {/* Card background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <CardContent className="p-8 relative z-10">
                <div className="flex flex-col items-center text-center">
                  {/* Avatar */}
                  <div className="relative mb-6">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-amber-200 group-hover:border-amber-400 transition-colors duration-300">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    {/* Achievement badge */}
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white shadow-lg">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Member Info */}
                  <h3 className="text-2xl font-bold text-amber-900 mb-2 group-hover:text-amber-800 transition-colors">
                    {member.name}
                  </h3>
                  
                  <Badge className="bg-amber-100 text-amber-800 border-amber-300 mb-4 px-3 py-1">
                    {member.position}
                  </Badge>
                  
                  <p className="text-amber-700 leading-relaxed mb-6 max-w-sm">
                    {member.bio}
                  </p>

                  {/* Skills */}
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

                  {/* Contact Buttons */}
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

        {/* Company Values Section */}
        <div className="mt-20 bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-amber-900 mb-4">
              Nos Valeurs & Engagement
            </h3>
            <p className="text-amber-700 text-lg max-w-2xl mx-auto">
              Ce qui nous guide dans chaque projet et chaque relation client
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl">
                🎯
              </div>
              <h4 className="text-xl font-bold text-amber-900 mb-3">Excellence</h4>
              <p className="text-amber-700">
                Nous visons l'excellence dans chaque détail, de la conception à la livraison, 
                pour dépasser les attentes de nos clients hôteliers.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl">
                🤝
              </div>
              <h4 className="text-xl font-bold text-amber-900 mb-3">Partenariat</h4>
              <p className="text-amber-700">
                Nous considérons chaque client comme un partenaire à long terme, 
                partageant leurs succès et les accompagnant dans leur croissance.
              </p>
            </div>

            <div className="text-center">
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

        {/* Join Our Team CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-amber-900 mb-4">
            Vous Partagez Notre Vision ?
          </h3>
          <p className="text-amber-700 mb-8 max-w-2xl mx-auto">
            Nous recherchons toujours des talents passionnés pour rejoindre notre équipe 
            et contribuer au développement digital de l'hôtellerie africaine.
          </p>
          <Button 
            size="lg" 
            className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Postuler Maintenant
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Team;