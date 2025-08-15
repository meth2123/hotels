import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
  MapPin, 
  Calendar, 
  Star,
  Filter,
  Grid,
  List
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { mockProjects } from '../data/mock';

const Portfolio = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedType, setSelectedType] = useState('all');

  const getTypeLabel = (type) => {
    const types = {
      luxury: 'Luxe',
      business: 'Affaires',
      resort: 'Resort & Spa',
      boutique: 'Boutique'
    };
    return types[type] || type;
  };

  const getTypeColor = (type) => {
    const colors = {
      luxury: 'bg-amber-100 text-amber-800 border-amber-300',
      business: 'bg-blue-100 text-blue-800 border-blue-300',
      resort: 'bg-green-100 text-green-800 border-green-300',
      boutique: 'bg-purple-100 text-purple-800 border-purple-300'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getBudgetColor = (budget) => {
    const colors = {
      luxury: 'text-amber-600',
      premium: 'text-amber-500',
      standard: 'text-amber-400'
    };
    return colors[budget] || 'text-gray-500';
  };

  const filteredProjects = selectedType === 'all' 
    ? mockProjects 
    : mockProjects.filter(project => project.type === selectedType);

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-10 w-32 h-32 bg-amber-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-40 right-10 w-48 h-48 bg-amber-300 rounded-full opacity-15 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
            🏨 Nos Réalisations
          </Badge>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
            Portfolio de
            <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
              Sites Web Hôteliers
            </span>
          </h2>
          
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos créations web pour des hôtels prestigieux en Afrique et en Europe. 
            Chaque projet reflète l'excellence et l'innovation dans l'hôtellerie de luxe.
          </p>
        </div>

        {/* Filters and View Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6">
          <Tabs value={selectedType} onValueChange={setSelectedType} className="w-full lg:w-auto">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto bg-white border border-amber-200">
              <TabsTrigger value="all" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                Tous
              </TabsTrigger>
              <TabsTrigger value="luxury" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                Luxe
              </TabsTrigger>
              <TabsTrigger value="business" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                Affaires
              </TabsTrigger>
              <TabsTrigger value="resort" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                Resort
              </TabsTrigger>
              <TabsTrigger value="boutique" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                Boutique
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center space-x-4">
            <span className="text-amber-700 font-medium">
              {filteredProjects.length} projet{filteredProjects.length > 1 ? 's' : ''}
            </span>
            
            <div className="flex bg-white border border-amber-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-amber-100 text-amber-800' : 'text-amber-600 hover:text-amber-800'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-amber-100 text-amber-800' : 'text-amber-600 hover:text-amber-800'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Projects Grid/List */}
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
          {filteredProjects.map((project, index) => (
            <Card 
              key={project.id} 
              className={`group hover:shadow-2xl transition-all duration-500 border-2 border-amber-100 hover:border-amber-300 hover:-translate-y-2 bg-white relative overflow-hidden ${
                viewMode === 'list' ? 'flex flex-col lg:flex-row' : ''
              }`}
            >
              {/* Project Image */}
              <div className={`relative overflow-hidden ${viewMode === 'list' ? 'lg:w-1/2' : 'h-64'}`}>
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Status Badge */}
                <Badge 
                  className={`absolute top-4 left-4 ${
                    project.status === 'completed' 
                      ? 'bg-green-100 text-green-800 border-green-300' 
                      : 'bg-orange-100 text-orange-800 border-orange-300'
                  }`}
                >
                  {project.status === 'completed' ? '✅ Terminé' : '🚧 En cours'}
                </Badge>

                {/* Year Badge */}
                <Badge className="absolute top-4 right-4 bg-white/90 text-amber-800">
                  {project.year}
                </Badge>

                {/* Hover overlay with link */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button 
                    size="sm" 
                    className="bg-white text-amber-800 hover:bg-amber-50"
                    onClick={() => window.open(project.url, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visiter le Site
                  </Button>
                </div>
              </div>

              <div className={viewMode === 'list' ? 'lg:w-1/2 p-6' : ''}>
                <CardHeader className={viewMode === 'list' ? 'p-0 pb-4' : ''}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-amber-900 group-hover:text-amber-800 transition-colors">
                      {project.name}
                    </h3>
                    <Badge className={`${getTypeColor(project.type)} text-xs`}>
                      {getTypeLabel(project.type)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-amber-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                  
                  <p className="text-amber-700 leading-relaxed">
                    {project.description}
                  </p>
                </CardHeader>

                <CardContent className={viewMode === 'list' ? 'p-0' : ''}>
                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-amber-500 fill-current" />
                        <span className="text-amber-600 text-sm">{feature}</span>
                      </div>
                    ))}
                    {project.features.length > 3 && (
                      <div className="text-amber-500 text-sm font-medium">
                        +{project.features.length - 3} autres fonctionnalités
                      </div>
                    )}
                  </div>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-amber-100">
                    <div className={`text-sm font-bold ${getBudgetColor(project.budget)}`}>
                      Gamme {project.budget}
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-amber-700 hover:text-amber-800 hover:bg-amber-50"
                      onClick={() => window.open(project.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Voir le projet
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 bg-gradient-to-r from-amber-50 to-amber-100 rounded-3xl p-8 lg:p-12 border border-amber-200">
          <h3 className="text-3xl font-bold text-amber-900 mb-4">
            Votre Hôtel Mérite une Présence Digitale Exceptionnelle
          </h3>
          <p className="text-amber-700 mb-8 max-w-3xl mx-auto text-lg">
            Rejoignez les hôtels qui nous font confiance et transformez votre image de marque 
            avec un site web qui génère des réservations directes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Demander un Devis
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
            >
              Télécharger Notre Brochure
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;