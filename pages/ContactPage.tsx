import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gfi-blue mb-4">Contactez-nous</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une question sur nos services ou nos produits ? Nos experts sont là pour vous répondre.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Info Card */}
          <div className="flex-1 bg-gfi-blue text-white rounded-[2.5rem] p-10 md:p-12 relative overflow-hidden">
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-gfi-leafGreen/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
             
             <h3 className="text-2xl font-bold mb-8">Nos Coordonnées</h3>
             
             <div className="space-y-8 relative z-10">
               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-gfi-leafGreen" />
                 </div>
                 <div>
                   <h4 className="font-bold text-lg mb-1">Téléphone</h4>
                   <p className="text-gray-300">+33 1 23 45 67 89</p>
                   <p className="text-sm text-gray-500 mt-1">Lun-Ven, 9h-18h</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-gfi-leafGreen" />
                 </div>
                 <div>
                   <h4 className="font-bold text-lg mb-1">Email</h4>
                   <p className="text-gray-300">contact@gfi-industries.com</p>
                   <p className="text-sm text-gray-500 mt-1">Réponse sous 24h</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-gfi-leafGreen" />
                 </div>
                 <div>
                   <h4 className="font-bold text-lg mb-1">Siège Social</h4>
                   <p className="text-gray-300 leading-relaxed">
                     1234 Avenue de l'Innovation,<br/>
                     Eco-Park Industriel,<br/>
                     75000 Paris, France
                   </p>
                 </div>
               </div>
             </div>
          </div>

          {/* Form */}
          <div className="flex-1 bg-gray-50 p-10 md:p-12 rounded-[2.5rem]">
            <h3 className="text-2xl font-bold text-gfi-blue mb-6">Envoyez-nous un message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Prénom</label>
                  <input type="text" className="w-full p-4 bg-white rounded-xl border-2 border-transparent focus:border-gfi-leafGreen outline-none transition-colors" placeholder="Jean" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nom</label>
                  <input type="text" className="w-full p-4 bg-white rounded-xl border-2 border-transparent focus:border-gfi-leafGreen outline-none transition-colors" placeholder="Dupont" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full p-4 bg-white rounded-xl border-2 border-transparent focus:border-gfi-leafGreen outline-none transition-colors" placeholder="jean@exemple.com" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full p-4 bg-white rounded-xl border-2 border-transparent focus:border-gfi-leafGreen outline-none transition-colors resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-gfi-redAccent text-white rounded-xl font-bold hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-500/20">
                Envoyer le message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
