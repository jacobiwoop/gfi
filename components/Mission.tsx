import React from 'react';
import { CheckCircle2, Quote } from 'lucide-react';

const Mission: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden relative">
      {/* Decorative leaf background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#EAFBF3] rounded-l-[10rem] -z-0 hidden lg:block"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION MISSION */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
            <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold text-gfi-blue mb-8 uppercase tracking-wide">
                    Notre Mission
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    Nous avons pour objectif de produire des huiles végétales naturelles répondant aux plus hauts standards de qualité, tout en soutenant les filières agricoles locales.
                </p>

                <div className="bg-white border-l-4 border-gfi-leafGreen p-8 rounded-r-xl shadow-sm relative">
                    <Quote className="absolute top-4 left-4 w-8 h-8 text-gfi-leafGreen/20 transform -scale-x-100" />
                    <p className="text-lg italic text-gfi-darkGreen font-medium pl-6">
                        "Nous travaillons main dans la main avec des producteurs, coopératives et acteurs régionaux pour assurer une matière première saine, traçable et durable."
                    </p>
                </div>
            </div>

            <div className="flex-1 relative flex justify-center lg:justify-end">
                <div className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full overflow-hidden border-8 border-white shadow-2xl relative z-10">
                    <img 
                        src="https://images.unsplash.com/photo-1615485925694-a67994143d99?q=80&w=1000&auto=format&fit=crop" 
                        alt="Mission agriculture durable" 
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                </div>
                {/* Green Circle Decor */}
                <div className="absolute top-0 right-10 w-[500px] h-[500px] rounded-full border-2 border-gfi-leafGreen/30 -z-0 transform translate-x-8 -translate-y-8"></div>
            </div>
        </div>

        {/* SECTION VISION */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
             <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold text-gfi-blue mb-8 uppercase tracking-wide">
                    Notre Vision
                </h2>
                <p className="text-xl text-gray-800 font-medium mb-8">
                    Nous aspirons à devenir une référence ouest-africaine dans la production d’huiles végétales naturelles.
                </p>

                <ul className="space-y-4 mb-10">
                    {[
                        "La qualité supérieure de nos huiles",
                        "Un processus de production moderne, maîtrisé et écoresponsable",
                        "Un impact positif sur les communautés agricoles",
                        "Répondre aux besoins des ménages, artisans, industries et marchés internationaux"
                    ].map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-gfi-leafGreen shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-lg">{item}</span>
                        </li>
                    ))}
                </ul>

                <div className="bg-gfi-blue text-white p-6 rounded-xl text-center shadow-lg">
                    <p className="text-lg font-serif italic">
                        "Nous croyons fermement en une industrie locale forte, compétitive et tournée vers l’avenir."
                    </p>
                </div>
            </div>

            <div className="flex-1">
                <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video lg:aspect-square group">
                    <img 
                         src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop" 
                         alt="Innovation Lab" 
                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                        <div className="absolute bottom-6 left-6 text-white">
                            <p className="font-bold text-xl">Laboratoire d'Innovation</p>
                            <p className="text-sm opacity-80">Cotonou, Bénin</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Mission;