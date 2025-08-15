import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
  MapPin, 
  Calendar, 
  Star,
  Filter,
  Grid,
  List,
  Search,
  ArrowRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { projectsAPI } from '../services/api';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, selectedType, searchTerm]);

  const loadProjects = async () => {
    try {
      const response = await projectsAPI.getAll({ visible_only: true });
      setProjects(response.data);
    } catch (error) {
      console.error('Error loading projects:', error);
      // Fallback to mock data if API fails
      const { mockProjects } = await import('../data/mock');
      setProjects(mockProjects);
    } finally {
      setIsLoading(false);
    }
  };

  const filterProjects = () => {
    let filtered = projects;

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(project => project.type === selectedType);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-8 h-8 bg-white rounded-full animate-ping"></div>
          </div>
          <p className="text-amber-800 font-medium">Chargement du portfolio...</p>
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
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 px-4 py-2 text-sm font-medium mb-4">
              🏨 Notre Portfolio
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              Portfolio de
              <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                Sites Web Hôteliers
              </span>
            </h1>
            
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Découvrez nos créations web pour des hôtels prestigieux en Afrique et en Europe. 
              Chaque projet reflète l'excellence et l'innovation dans l'hôtellerie de luxe.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un hôtel, une ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300"
              />
            </div>

            {/* Type Filter */}
            <Tabs value={selectedType} onValueChange={setSelectedType} className="w-full lg:w-auto">
              <TabsList className="grid w-full grid-cols-5 lg:w-auto bg-white border border-amber-200">
                <TabsTrigger value="all" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                  Tous ({projects.length})
                </TabsTrigger>
                <TabsTrigger value="luxury" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                  Luxe ({projects.filter(p => p.type === 'luxury').length})
                </TabsTrigger>
                <TabsTrigger value="business" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                  Affaires ({projects.filter(p => p.type === 'business').length})
                </TabsTrigger>
                <TabsTrigger value="resort" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                  Resort ({projects.filter(p => p.type === 'resort').length})
                </TabsTrigger>
                <TabsTrigger value="boutique" className="data-[state=active]:bg-amber-100 data-[state=active]:text-amber-800">
                  Boutique ({projects.filter(p => p.type === 'boutique').length})
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* View Mode */}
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
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Aucun projet trouvé</h3>
              <p className="text-amber-700 mb-6">
                Essayez de modifier vos critères de recherche ou de filtrage.
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('all');
                }}
                className="bg-amber-800 hover:bg-amber-900 text-white"
              >
                Voir tous les projets
              </Button>
            </div>
          ) : (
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
                      <div className="flex space-x-2">
                        <Link to={`/project/${project.id}`}>
                          <Button 
                            size="sm" 
                            className="bg-white text-amber-800 hover:bg-amber-50"
                          >
                            <ArrowRight className="w-4 h-4 mr-2" />
                            Voir Détails
                          </Button>
                        </Link>
                        {project.url && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="bg-white/90 border-white text-amber-800 hover:bg-white"
                            onClick={() => window.open(project.url, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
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
                        <Link to={`/project/${project.id}`}>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-amber-700 hover:text-amber-800 hover:bg-amber-50"
                          >
                            <ArrowRight className="w-4 h-4 mr-2" />
                            Voir le projet
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          )}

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
              <Link to="/services">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
                >
                  Voir Nos Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;