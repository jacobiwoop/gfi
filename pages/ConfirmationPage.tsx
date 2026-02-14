import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';

const ConfirmationPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-4 flex items-center justify-center">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl max-w-xl w-full text-center relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gfi-leafGreen"></div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-gfi-leafGreen/10 rounded-full blur-3xl"></div>

        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-gfi-leafGreen" />
        </div>

        <h1 className="text-3xl font-bold text-gfi-blue mb-4">Merci pour votre commande !</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Votre commande a été confirmée avec succès. Vous recevrez bientôt un email de confirmation avec les détails de suivi.
        </p>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left flex items-start gap-4">
          <Package className="w-6 h-6 text-gfi-blue shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-gfi-blue text-sm">Numéro de commande</h4>
            <p className="text-gray-500 text-sm">#GFI-{Math.floor(Math.random() * 10000)}</p>
            <p className="text-xs text-gfi-leafGreen mt-2">Estimation de livraison : 3-5 jours ouvrés</p>
          </div>
        </div>

        <Link to="/" className="inline-flex items-center gap-2 bg-gfi-blue text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-colors">
          Retour à l'accueil <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default ConfirmationPage;
