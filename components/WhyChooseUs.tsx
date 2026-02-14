import React from 'react';
import { ShieldCheck, Sprout, Factory, ArrowRight } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
       {/* Container */}
       <div className="container mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1a3680] mb-6">Pourquoi nous choisir ?</h2>
            <p className="text-gray-600 leading-relaxed text-lg max-w-3xl mx-auto">
              Nous nous engageons à offrir des huiles végétales d'exception, issues de matières premières
              soigneusement sélectionnées et transformées selon les normes les plus strictes. Notre ambition
              est de valoriser les ressources locales tout en répondant aux exigences des marchés nationaux et
              internationaux.
            </p>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-8 max-w-7xl mx-auto">
             
             {/* Card 1: Certified Quality */}
             <div className="flex-1 w-full lg:max-w-md bg-[#1a3680] text-white p-10 rounded-[2rem] relative z-0 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mb-8">
                   <ShieldCheck className="w-10 h-10 text-gfi-leafGreen" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Qualité Certifiée</h3>
                <p className="text-blue-100 mb-8 leading-relaxed font-light">
                  Toutes nos huiles sont extraites à froid et respectent les standards internationaux,
                  garantissant pureté, stabilité et richesse nutritionnelle.
                </p>
                <a href="#" className="mt-auto flex items-center gap-2 text-gfi-leafGreen font-bold hover:text-white transition-colors group">
                  En savoir plus <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
             </div>

             {/* Card 2: Local Impact (Center Highlight) */}
             <div className="flex-1 w-full lg:max-w-md bg-white text-gray-800 p-10 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative z-10 transform lg:-translate-y-8 border-t-[6px] border-gfi-leafGreen flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center mb-8">
                   <Sprout className="w-12 h-12 text-gfi-darkGreen" />
                </div>
                <h3 className="text-3xl font-bold text-[#1a3680] mb-4">Impact Local</h3>
                <p className="text-gray-500 mb-10 leading-relaxed">
                  Nous valorisons les filières agricoles du Bénin grâce à des partenariats durables
                  avec les producteurs locaux.
                </p>
                <button className="mt-auto bg-gfi-darkGreen text-white px-8 py-3.5 rounded-lg font-bold hover:bg-emerald-900 transition-all hover:-translate-y-1 shadow-lg shadow-emerald-900/20 flex items-center gap-2">
                  Notre Mission <ArrowRight className="w-5 h-5" />
                </button>
             </div>

             {/* Card 3: Technology */}
             <div className="flex-1 w-full lg:max-w-md bg-[#1a3680] text-white p-10 rounded-[2rem] relative z-0 flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mb-8">
                   <Factory className="w-10 h-10 text-gfi-leafGreen" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Technologie</h3>
                <p className="text-blue-100 mb-8 leading-relaxed font-light">
                  Nos équipements modernes et nos contrôles qualité rigoureux assurent une huile fiable, traçable
                  et parfaitement adaptée aux besoins alimentaires et cosmétiques.
                </p>
                <a href="#" className="mt-auto flex items-center gap-2 text-gfi-leafGreen font-bold hover:text-white transition-colors group">
                  Voir les équipements <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
             </div>

          </div>
       </div>
    </section>
  );
};

export default WhyChooseUs;