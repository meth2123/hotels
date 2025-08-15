import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

const LegalTerms = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6E7C1] via-white to-[#D4AF37] py-16">
      <div className="container mx-auto px-4">
        {/* Back button */}
        <Link to="/" className="inline-flex items-center space-x-2 text-amber-700 hover:text-amber-800 mb-8 transition-colors duration-300">
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à l'accueil</span>
        </Link>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-amber-200">
          <h1 className="text-4xl font-bold text-amber-900 mb-8 text-center">
            Mentions Légales
          </h1>
          
          <div className="space-y-8 text-amber-800">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Éditeur du Site</h2>
              <div className="space-y-2">
                <p><strong>Raison sociale :</strong> CM Web Designer</p>
                <p><strong>Forme juridique :</strong> Entreprise individuelle</p>
                <p><strong>Adresse :</strong> Dakar, Plateau, Avenue Léopold Sédar Senghor, Sénégal</p>
                <p><strong>Téléphone :</strong> +221 77 123 45 67</p>
                <p><strong>Email :</strong> contact@cmwebdesigner.sn</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Directeur de Publication</h2>
              <p>Le directeur de publication du site est le représentant légal de CM Web Designer.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Hébergement</h2>
              <div className="space-y-2">
                <p><strong>Hébergeur :</strong> Emergent Agent Platform</p>
                <p><strong>Adresse :</strong> Services cloud distribués</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Propriété Intellectuelle</h2>
              <p>
                L'ensemble de ce site relève de la législation sénégalaise et internationale sur le droit d'auteur et la propriété intellectuelle. 
                Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
              <p className="mt-4">
                La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite 
                sauf autorisation expresse du directeur de publication.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Responsabilité</h2>
              <p>
                Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, 
                mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.
              </p>
              <p className="mt-4">
                Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, 
                merci de bien vouloir le signaler par email à contact@cmwebdesigner.sn.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Liens Hypertextes</h2>
              <p>
                Les liens hypertextes mis en place dans le cadre du présent site web en direction d'autres ressources 
                présentes sur le réseau Internet ne sauraient engager la responsabilité de CM Web Designer.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-amber-900">Contact</h2>
              <p>
                Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter :
              </p>
              <div className="mt-4 space-y-2">
                <p><strong>Email :</strong> contact@cmwebdesigner.sn</p>
                <p><strong>Téléphone :</strong> +221 77 123 45 67</p>
                <p><strong>Adresse :</strong> Dakar, Plateau, Avenue Léopold Sédar Senghor, Sénégal</p>
              </div>
            </section>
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

export default LegalTerms;