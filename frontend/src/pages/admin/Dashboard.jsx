import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  MessageSquare, 
  Star, 
  TrendingUp,
  Calendar,
  Eye,
  EyeOff,
  Plus,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { adminAPI } from '../../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsResponse, activityResponse] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getRecentActivity()
      ]);
      
      setStats(statsResponse.data);
      setRecentActivity(activityResponse.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'project':
        return <BarChart3 className="w-4 h-4" />;
      case 'message':
        return <MessageSquare className="w-4 h-4" />;
      case 'testimonial':
        return <Star className="w-4 h-4" />;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'project':
        return 'bg-blue-100 text-blue-800';
      case 'message':
        return 'bg-green-100 text-green-800';
      case 'testimonial':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center animate-pulse">
            <div className="w-8 h-8 bg-white rounded-full animate-ping"></div>
          </div>
          <p className="text-amber-800 font-medium">Chargement des données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amber-900 mb-2">
              Dashboard Administrateur
            </h1>
            <p className="text-amber-700">
              Vue d'ensemble de votre portfolio CM Web Designer
            </p>
          </div>
          
          <div className="flex space-x-4 mt-4 lg:mt-0">
            <Link to="/admin/projects">
              <Button className="bg-amber-800 hover:bg-amber-900 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Nouveau Projet
              </Button>
            </Link>
            <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50">
              <Settings className="w-4 h-4 mr-2" />
              Paramètres
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-amber-700">
                Projets Totaux
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-900">
                {stats?.projects?.total || 0}
              </div>
              <p className="text-xs text-amber-600 mt-1">
                {stats?.projects?.visible || 0} visibles, {stats?.projects?.hidden || 0} masqués
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-amber-700">
                Messages
              </CardTitle>
              <MessageSquare className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-900">
                {stats?.messages?.new || 0}
              </div>
              <p className="text-xs text-amber-600 mt-1">
                Nouveaux messages en attente
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-amber-700">
                Témoignages
              </CardTitle>
              <Star className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-900">
                {stats?.testimonials?.total || 0}
              </div>
              <p className="text-xs text-amber-600 mt-1">
                {stats?.testimonials?.visible || 0} visibles
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-amber-700">
                Utilisateurs
              </CardTitle>
              <Users className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-900">
                {stats?.users?.total || 0}
              </div>
              <p className="text-xs text-amber-600 mt-1">
                {stats?.users?.admins || 0} administrateurs
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="border-2 border-amber-100">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-amber-900 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Activité Récente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.length > 0 ? (
                  recentActivity.slice(0, 10).map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-amber-50 transition-colors duration-200">
                      <Badge className={`${getActivityColor(activity.type)} flex items-center space-x-1 px-2 py-1`}>
                        {getActivityIcon(activity.type)}
                        <span className="capitalize text-xs">{activity.type}</span>
                      </Badge>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-amber-900 truncate">
                          {activity.title}
                        </p>
                        <p className="text-xs text-amber-600 truncate">
                          {activity.description}
                        </p>
                        <p className="text-xs text-amber-500 mt-1">
                          {formatDate(activity.date)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-amber-600 text-center py-8">
                    Aucune activité récente
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-2 border-amber-100">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-amber-900">
                Actions Rapides
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Link to="/admin/projects">
                  <Button className="w-full bg-amber-800 hover:bg-amber-900 text-white h-16 flex flex-col items-center justify-center space-y-1">
                    <Plus className="w-5 h-5" />
                    <span className="text-xs">Nouveau Projet</span>
                  </Button>
                </Link>

                <Link to="/admin/testimonials">
                  <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 h-16 flex flex-col items-center justify-center space-y-1">
                    <Star className="w-5 h-5" />
                    <span className="text-xs">Témoignages</span>
                  </Button>
                </Link>

                <Link to="/admin/contacts">
                  <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 h-16 flex flex-col items-center justify-center space-y-1">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-xs">Messages</span>
                  </Button>
                </Link>

                <Link to="/admin/services">
                  <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 h-16 flex flex-col items-center justify-center space-y-1">
                    <Settings className="w-5 h-5" />
                    <span className="text-xs">Services</span>
                  </Button>
                </Link>
              </div>

              {/* Summary Stats */}
              <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg">
                <h4 className="font-bold text-amber-900 mb-3">Résumé de la Semaine</h4>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-amber-700">
                      {stats?.projects?.recent || 0}
                    </div>
                    <div className="text-xs text-amber-600">Nouveaux Projets</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-amber-700">
                      {stats?.messages?.recent || 0}
                    </div>
                    <div className="text-xs text-amber-600">Nouveaux Messages</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;