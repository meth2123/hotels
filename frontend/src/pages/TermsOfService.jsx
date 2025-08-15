import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const TermsOfService = () => {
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
            <FileText className="w-16 h-16 text-amber-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-amber-900 mb-4">
              Conditions Générales de Vente
            </h1>
            <p className="text-amber-700 text-lg">
              Conditions applicables à nos services de création de sites web hôteliers
            </p>
          </div>
          
          <div className="space-y-8">
            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <CheckCircle className="w-5 h-5" />
                  <span>1. Objet et Domaine d'Application</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800 space-y-4">
                <p>
                  Les présentes conditions générales de vente (CGV) régissent les relations contractuelles 
                  entre CM Web Designer et ses clients pour la fourniture de services de :
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Création et développement de sites web hôteliers</li>
                  <li>Systèmes de réservation en ligne</li>
                  <li>Applications mobiles pour l'hôtellerie</li>
                  <li>Services de maintenance et support</li>
                  <li>Formation et consulting digital</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <FileText className="w-5 h-5" />
                  <span>2. Commandes et Devis</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800 space-y-4">
                <p><strong>2.1 Processus de commande :</strong></p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Audit gratuit et analyse des besoins</li>
                  <li>Établissement d'un devis détaillé</li>
                  <li>Validation du devis par le client</li>
                  <li>Signature du contrat et versement d'acompte</li>
                </ul>
                
                <p><strong>2.2 Validité des devis :</strong></p>
                <p>Les devis sont valables 30 jours à compter de leur émission.</p>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <AlertTriangle className="w-5 h-5" />
                  <span>3. Tarifs et Modalités de Paiement</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800 space-y-4">
                <p><strong>3.1 Tarification :</strong></p>
                <p>
                  Nos tarifs sont indiqués en FCFA (Francs CFA) hors taxes. 
                  La TVA applicable sera précisée selon la réglementation en vigueur.
                </p>
                
                <p><strong>3.2 Modalités de paiement :</strong></p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Acompte de 50% à la signature du contrat</li>
                  <li>30% à la validation de la maquette</li>
                  <li>20% à la livraison finale</li>
                </ul>

                <p><strong>3.3 Moyens de paiement acceptés :</strong></p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Virement bancaire</li>
                  <li>Mobile Money (Orange Money, Wave)</li>
                  <li>Chèque (pour les entreprises sénégalaises)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <CheckCircle className="w-5 h-5" />
                  <span>4. Délais de Livraison</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800 space-y-4">
                <p><strong>4.1 Délais standards :</strong></p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Site vitrine : 2-4 semaines</li>
                  <li>Site avec système de réservation : 4-8 semaines</li>
                  <li>Application mobile : 6-12 semaines</li>
                </ul>
                
                <p><strong>4.2 Conditions :</strong></p>
                <p>
                  Les délais courent à compter de la réception de l'acompte et de tous les éléments 
                  nécessaires fournis par le client (textes, images, logos, etc.).
                </p>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <XCircle className="w-5 h-5" />
                  <span>5. Propriété Intellectuelle</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800 space-y-4">
                <p><strong>5.1 Propriété du code :</strong></p>
                <p>
                  Le client devient propriétaire du code source et des fichiers de son site web 
                  après paiement intégral de la facture.
                </p>
                
                <p><strong>5.2 Éléments tiers :</strong></p>
                <p>
                  Les licences des éléments tiers (thèmes, plugins, images) restent soumises 
                  à leurs conditions d'utilisation respectives.
                </p>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-amber-900">
                  <AlertTriangle className="w-5 h-5" />
                  <span>6. Garanties et Responsabilité</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-amber-800 space-y-4">
                <p><strong>6.1 Garantie :</strong></p>
                <p>
                  Nous garantissons le bon fonctionnement du site web pendant 3 mois après livraison 
                  (correction des bugs sans frais supplémentaires).
                </p>
                
                <p><strong>6.2 Limite de responsabilité :</strong></p>
                <p>
                  Notre responsabilité est limitée au montant des sommes versées par le client. 
                  Nous ne saurions être tenus responsables des dommages indirects.
                </p>
              </CardContent>
            </Card>

            <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
              <h3 className="text-xl font-bold text-amber-900 mb-4">Contact</h3>
              <p className="text-amber-800 mb-4">
                Pour toute question concernant nos conditions générales de vente :
              </p>
              <div className="space-y-2 text-amber-800">
                <p><strong>Email :</strong> contact@cmwebdesigner.sn</p>
                <p><strong>Téléphone :</strong> +221 77 123 45 67</p>
                <p><strong>Adresse :</strong> Dakar, Plateau, Avenue Léopold Sédar Senghor, Sénégal</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border">
              <p className="text-sm text-gray-600">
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

export default TermsOfService;