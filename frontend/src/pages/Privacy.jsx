import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Lock, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] py-16">
      <div className="container mx-auto px-4">
        {/* Back button */}
        <Link to="/" className="inline-flex items-center space-x-2 text-amber-700 hover:text-amber-800 mb-8 transition-colors duration-300">
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l'accueil</span>
        </Link>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-amber-200">
          <div className="text-center mb-8">
            <Shield className="w-16 h-16 text-amber-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-amber-900 mb-4">
              Politique de Confidentialité
            </h1>
            <p className="text-amber-700 text-lg">
              Nous protégeons vos données personnelles avec le plus grand soin
            </p>
          </div>
          
          <div className="grid gap-6">
            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <Eye className="w-5 h-5" />
                  <span>Collecte des Données</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800">
                <p className="mb-4">
                  Nous collectons les informations que vous nous fournissez directement lorsque vous :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Remplissez notre formulaire de contact</li>
                  <li>Demandez un devis pour nos services</li>
                  <li>Vous inscrivez à notre newsletter</li>
                  <li>Naviguez sur notre site web</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <Lock className="w-5 h-5" />
                  <span>Utilisation des Données</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800">
                <p className="mb-4">
                  Nous utilisons vos données personnelles pour :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Répondre à vos demandes et questions</li>
                  <li>Vous fournir nos services de création de sites web</li>
                  <li>Vous envoyer des informations sur nos services (avec votre consentement)</li>
                  <li>Améliorer notre site web et nos services</li>
                  <li>Respecter nos obligations légales</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <Shield className="w-5 h-5" />
                  <span>Protection des Données</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800">
                <p className="mb-4">
                  Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Chiffrement des données sensibles</li>
                  <li>Accès limité aux données personnelles</li>
                  <li>Formation régulière de nos équipes</li>
                  <li>Surveillance et audit de sécurité</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <Users className="w-5 h-5" />
                  <span>Vos Droits</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800">
                <p className="mb-4">
                  Conformément à la réglementation en vigueur, vous disposez des droits suivants :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Droit d'accès :</strong> Obtenir une copie de vos données personnelles</li>
                  <li><strong>Droit de rectification :</strong> Corriger les données inexactes</li>
                  <li><strong>Droit à l'effacement :</strong> Demander la suppression de vos données</li>
                  <li><strong>Droit d'opposition :</strong> Vous opposer au traitement de vos données</li>
                  <li><strong>Droit à la portabilité :</strong> Récupérer vos données dans un format standard</li>
                </ul>
              </CardContent>
            </Card>

            <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
              <h3 className="text-xl font-bold text-amber-900 mb-4">Contact & Exercice de vos Droits</h3>
              <p className="text-amber-800 mb-4">
                Pour exercer vos droits ou pour toute question concernant cette politique de confidentialité, 
                vous pouvez nous contacter :
              </p>
              <div className="space-y-2 text-amber-800">
                <p><strong>Email :</strong> contact@cmwebdesigner.sn</p>
                <p><strong>Téléphone :</strong> +221 77 123 45 67</p>
                <p><strong>Adresse :</strong> Dakar, Plateau, Avenue Léopold Sédar Senghor, Sénégal</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mise à Jour</h3>
              <p className="text-gray-800">
                Cette politique de confidentialité peut être mise à jour périodiquement. 
                La date de dernière mise à jour est affichée en bas de cette page.
              </p>
              <p className="text-sm text-gray-600 mt-4">
                <strong>Dernière mise à jour :</strong> Août 2025
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/">
              <Button className="bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 rounded-full">
                Retour à l'accueil
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;