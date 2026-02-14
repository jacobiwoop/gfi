import React from 'react';

const History: React.FC = () => {
  return (
    <section id="history" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Image Side */}
            <div className="flex-1 order-2 lg:order-1 relative">
                <div className="relative z-10 rounded-[3rem] rounded-tr-none overflow-hidden shadow-2xl h-[500px]">
                    <img 
                        src="https://images.unsplash.com/photo-1474979266404-7cadd259d366?q=80&w=1000&auto=format&fit=crop" 
                        alt="Bouteilles d'huile naturelle" 
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gfi-leafGreen/20 rounded-full blur-2xl -z-0"></div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gfi-blue/10 rounded-full blur-3xl -z-0"></div>
            </div>

            {/* Content Side */}
            <div className="flex-1 order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-bold text-gfi-blue mb-8">
                  Notre Histoire
                </h2>
                
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                    <p>
                        L’entreprise est née d’une volonté claire : répondre à la demande croissante d’huiles végétales naturelles tout en valorisant les ressources exceptionnelles du Bénin.
                    </p>
                    <p>
                        Face à un marché national dépendant à plus de 80 % des importations, nous avons décidé de mettre en place une unité moderne capable de transformer localement les graines et les fruits oléagineux.
                    </p>
                    <p className="text-gfi-blue font-medium">
                        Depuis notre création, nous avons développé une expertise solide dans l’extraction à froid, garantissant des huiles pures, riches en nutriments et appréciées autant sur les marchés locaux que sur les marchés internationaux.
                    </p>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default History;