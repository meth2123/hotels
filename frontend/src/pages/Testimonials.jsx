import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Quote, ThumbsUp, TrendingUp, ArrowRight, Filter } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { testimonialsAPI } from '../services/api';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterRating, setFilterRating] = useState('all');

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const response = await testimonialsAPI.getAll({ visible_only: true });
      setTestimonials(response.data);
    } catch (error) {
      console.error('Error loading testimonials:', error);
      // Fallback to mock data if API fails
      const { mockTestimonials } = await import('../data/mock');
      setTestimonials(mockTestimonials);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredTestimonials = filterRating === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.rating === parseInt(filterRating));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-8 h-8 bg-white rounded-full animate-ping"></div>
          </div>
          <p className="text-amber-800 font-medium">Chargement des témoignages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-40 left-10 w-32 h-32 bg-amber-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-40 right-10 w-48 h-48 bg-amber-300 rounded-full opacity-15 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-amber-100 to-transparent rounded-full opacity-30"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
              💬 Témoignages Clients
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              Ils Nous Font
              <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                Confiance
              </span>
            </h1>
            
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Découvrez les retours de nos clients hôteliers qui ont transformé leur activité 
              grâce à nos solutions digitales sur mesure.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="text-center bg-gradient-to-br from-amber-50 to-white p-6 rounded-2xl border border-amber-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-amber-900 mb-1">4.9/5</div>
              <div className="text-amber-600 text-sm">Note Moyenne</div>
            </div>
            
            <div className="text-center bg-gradient-to-br from-amber-50 to-white p-6 rounded-2xl border border-amber-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <ThumbsUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-amber-900 mb-1">98%</div>
              <div className="text-amber-600 text-sm">Satisfaction</div>
            </div>
            
            <div className="text-center bg-gradient-to-br from-amber-50 to-white p-6 rounded-2xl border border-amber-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-amber-900 mb-1">+250%</div>
              <div className="text-amber-600 text-sm">Réservations</div>
            </div>
            
            <div className="text-center bg-gradient-to-br from-amber-50 to-white p-6 rounded-2xl border border-amber-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-amber-900 mb-1">50+</div>
              <div className="text-amber-600 text-sm">Hôtels Partenaires</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Filter */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
            <h2 className="text-3xl font-bold text-amber-900">
              Avis de Nos Clients ({filteredTestimonials.length})
            </h2>
            
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-amber-600" />
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
                className="px-4 py-2 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none bg-white"
              >
                <option value="all">Toutes les notes</option>
                <option value="5">5 étoiles seulement</option>
                <option value="4">4+ étoiles</option>
              </select>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredTestimonials.map((testimonial, index) => (
              <Card 
                key={testimonial.id} 
                className="group hover:shadow-2xl transition-all duration-500 border-2 border-amber-100 hover:border-amber-300 hover:-translate-y-2 bg-white relative overflow-hidden"
              >
                {/* Card background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Quote icon */}
                <div className="absolute top-4 right-4 text-amber-200 group-hover:text-amber-300 transition-colors duration-300">
                  <Quote className="w-8 h-8" />
                </div>
                
                <CardContent className="p-8 relative z-10">
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Testimonial Text */}
                  <p className="text-amber-700 leading-relaxed mb-6 italic text-lg">
                    "{testimonial.text}"
                  </p>
                  
                  {/* Author Info */}
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-14 h-14 border-2 border-amber-200 group-hover:border-amber-400 transition-colors duration-300">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback className="bg-amber-100 text-amber-800 font-bold">
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <h4 className="font-bold text-amber-900 group-hover:text-amber-800 transition-colors">
                        {testimonial.name}
                      </h4>
                      <p className="text-amber-600 text-sm">{testimonial.position}</p>
                      <p className="text-amber-500 text-sm font-medium">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Success Stories Section */}
          <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200 mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-amber-900 mb-4">
                Histoires de Réussite
              </h3>
              <p className="text-amber-700 text-lg max-w-2xl mx-auto">
                Des résultats concrets qui transforment les hôtels en destinations digitales de premier plan
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center bg-white rounded-2xl p-6 border border-amber-200 hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4">🏨</div>
                <h4 className="text-xl font-bold text-amber-900 mb-3">Royal Palace Dakar</h4>
                <div className="text-3xl font-bold text-amber-600 mb-2">+300%</div>
                <p className="text-amber-700 text-sm mb-4">Augmentation des réservations directes</p>
                <p className="text-amber-600 text-xs italic">
                  "Le nouveau site a révolutionné notre approche commerciale"
                </p>
              </div>

              <div className="text-center bg-white rounded-2xl p-6 border border-amber-200 hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4">🏖️</div>
                <h4 className="text-xl font-bold text-amber-900 mb-3">Resort Les Cocotiers</h4>
                <div className="text-3xl font-bold text-amber-600 mb-2">+150%</div>
                <p className="text-amber-700 text-sm mb-4">Croissance du chiffre d'affaires</p>
                <p className="text-amber-600 text-xs italic">
                  "L'intégration Mobile Money a tout changé"
                </p>
              </div>

              <div className="text-center bg-white rounded-2xl p-6 border border-amber-200 hover:shadow-lg transition-shadow duration-300">
                <div className="text-4xl mb-4">🏰</div>
                <h4 className="text-xl font-bold text-amber-900 mb-3">Château Versailles Lodge</h4>
                <div className="text-3xl font-bold text-amber-600 mb-2">+200%</div>
                <p className="text-amber-700 text-sm mb-4">Amélioration du taux de conversion</p>
                <p className="text-amber-600 text-xs italic">
                  "Un site qui reflète notre standing"
                </p>
              </div>
            </div>
          </div>

          {/* Video Testimonial Section */}
          <div className="text-center bg-white rounded-3xl p-8 lg:p-12 border border-amber-200 mb-16">
            <h3 className="text-2xl font-bold text-amber-900 mb-4">
              Témoignage Vidéo
            </h3>
            <p className="text-amber-700 mb-8 max-w-2xl mx-auto">
              Écoutez Amadou Diallo, Directeur du Royal Palace Dakar, partager son expérience 
              avec CM Web Designer et les résultats obtenus.
            </p>
            
            <div className="relative max-w-2xl mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 aspect-video flex items-center justify-center hover:from-amber-200 hover:to-amber-300 transition-colors duration-300 cursor-pointer">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-amber-700 transition-colors transform hover:scale-110 duration-300">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <p className="text-amber-800 font-medium">Cliquez pour regarder le témoignage</p>
                <p className="text-amber-600 text-sm">Durée: 2 min 30s</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200">
            <h3 className="text-3xl font-bold text-amber-900 mb-4">
              Rejoignez Nos Clients Satisfaits
            </h3>
            <p className="text-amber-700 mb-8 max-w-3xl mx-auto text-lg">
              Transformez votre hôtel en success story avec CM Web Designer. 
              Contactez-nous aujourd'hui pour découvrir comment nous pouvons vous aider.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Démarrer Mon Projet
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;