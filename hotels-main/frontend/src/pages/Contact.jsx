import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { contactAPI } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await contactAPI.send(formData);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });
    } catch (error) {
      setError(error.response?.data?.detail || 'Erreur lors de l\'envoi du message');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Message Envoyé !</h2>
          <p className="text-amber-700 mb-8">
            Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => setIsSuccess(false)}
              className="bg-amber-800 hover:bg-amber-900 text-white px-6 py-3 rounded-full"
            >
              Envoyer un Autre Message
            </Button>
            <Button 
              variant="outline"
              onClick={() => window.location.href = '/'}
              className="border-2 border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white px-6 py-3 rounded-full"
            >
              Retour à l'Accueil
            </Button>
          </div>
        </div>
      </div>
    );
  }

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
              📞 Contactez-Nous
            </Badge>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              Démarrons Votre
              <span className="block bg-gradient-to-r from-[#D4AF37] to-amber-600 bg-clip-text text-transparent">
                Projet Ensemble
              </span>
            </h1>
            
            <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
              Prêt à transformer votre hôtel en destination digitale premium ? 
              Contactez-nous pour un audit gratuit et découvrez comment nous pouvons 
              booster vos réservations directes.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-amber-900 mb-6">
                  Parlons de Votre Projet
                </h2>
                <p className="text-amber-700 text-lg leading-relaxed mb-8">
                  Notre équipe d'experts est à votre disposition pour analyser vos besoins 
                  et vous proposer une solution sur mesure qui maximise vos revenus.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-amber-900 mb-2">Téléphone</h3>
                        <p className="text-amber-700 mb-1">+221 77 123 45 67</p>
                        <p className="text-amber-600 text-sm">Lun-Ven: 8h-18h (GMT)</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-amber-900 mb-2">Email</h3>
                        <p className="text-amber-700 mb-1">contact@cmwebdesigner.sn</p>
                        <p className="text-amber-600 text-sm">Réponse sous 24h</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-amber-900 mb-2">Bureaux</h3>
                        <p className="text-amber-700 mb-1">Dakar, Plateau</p>
                        <p className="text-amber-700 mb-1">Avenue Léopold Sédar Senghor</p>
                        <p className="text-amber-600 text-sm">Sénégal • France • Afrique de l'Ouest</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-100 hover:border-amber-300 transition-colors duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-amber-900 mb-2">Horaires</h3>
                        <p className="text-amber-700 mb-1">Lun-Ven: 8h00 - 18h00</p>
                        <p className="text-amber-700 mb-1">Sam: 9h00 - 13h00</p>
                        <p className="text-amber-600 text-sm">Urgences: 24h/7j</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-2 border-amber-100 shadow-2xl">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">
                    Demandez Votre Audit Gratuit
                  </h3>

                  {error && (
                    <Alert className="mb-6 border-red-200 bg-red-50">
                      <AlertDescription className="text-red-800">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-amber-800 font-medium mb-2">
                          Nom complet *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300"
                          placeholder="Votre nom complet"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-amber-800 font-medium mb-2">
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300"
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-amber-800 font-medium mb-2">
                          Téléphone
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300"
                          placeholder="+221 77 123 45 67"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-amber-800 font-medium mb-2">
                          Nom de l'hôtel
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300"
                          placeholder="Nom de votre établissement"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-amber-800 font-medium mb-2">
                        Décrivez votre projet *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="6"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-400 focus:outline-none transition-colors duration-300 resize-vertical"
                        placeholder="Parlez-nous de votre hôtel, vos objectifs, et comment nous pouvons vous aider..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-amber-800 hover:bg-amber-900 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-5 h-5 bg-white rounded-full animate-pulse"></div>
                          <span>Envoi en cours...</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center space-x-2">
                          <Send className="w-5 h-5" />
                          <span>Envoyer ma Demande</span>
                        </div>
                      )}
                    </Button>

                    <p className="text-amber-600 text-sm text-center">
                      * Champs obligatoires. Nous nous engageons à répondre sous 24h.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-20 bg-gradient-to-r from-amber-50 to-amber-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-900 mb-4">
              Besoin d'une Réponse Rapide ?
            </h2>
            <p className="text-amber-700 text-lg max-w-2xl mx-auto">
              Choisissez le moyen de contact qui vous convient le mieux
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center border-2 border-amber-200 hover:border-amber-400 transition-colors duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-amber-900 mb-2">Appel Immédiat</h3>
                <p className="text-amber-700 text-sm mb-4">Discutons de votre projet maintenant</p>
                <Button className="bg-amber-800 hover:bg-amber-900 text-white w-full">
                  Appeler Maintenant
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center border-2 border-amber-200 hover:border-amber-400 transition-colors duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-amber-900 mb-2">Email Direct</h3>
                <p className="text-amber-700 text-sm mb-4">Réponse garantie sous 24h</p>
                <Button variant="outline" className="border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white w-full">
                  Envoyer un Email
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center border-2 border-amber-200 hover:border-amber-400 transition-colors duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-amber-900 mb-2">Rendez-vous</h3>
                <p className="text-amber-700 text-sm mb-4">Planifions une consultation</p>
                <Button variant="outline" className="border-amber-800 text-amber-800 hover:bg-amber-800 hover:text-white w-full">
                  Prendre RDV
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;