import React, { useState } from 'react';
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

const advantages = [
  {
    id: 1,
    title: 'Huiles 100% naturelles',
    subtitle: 'Non raffinées et pressées à froid',
    description: 'Une qualité supérieure préservant l’intégralité des nutriments et des propriétés actives. Nos méthodes d\'extraction douces garantissent que chaque goutte conserve la richesse originelle de la plante.',
  },
  {
    id: 2,
    title: 'Production locale maîtrisée',
    subtitle: 'Rigoureusement contrôlée',
    description: 'Processus conformes aux standards professionnels pour garantir régularité et sécurité. Nous supervisons chaque étape, de la récolte à la mise en bouteille, pour assurer une traçabilité totale.',
  },
  {
    id: 3,
    title: 'Solutions adaptées',
    subtitle: 'Alimentaire, cosmétique et bien-être',
    description: 'Des huiles polyvalentes répondant aux besoins des artisans et des industries. Que vous formuliez des soins de la peau ou des produits alimentaires, nos huiles s\'intègrent parfaitement à vos exigences.',
  },
];

const Advantages: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Content - Accordion */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1a3680] mb-8 font-serif">
              Avantages Clés
            </h2>
            <div className="w-20 h-1.5 bg-gfi-leafGreen rounded-full mb-12"></div>

            <div className="space-y-6">
              {advantages.map((advantage) => (
                <div 
                  key={advantage.id} 
                  className={`border-b border-gray-100 last:border-0 pb-6 transition-all duration-300 ${
                    openId === advantage.id ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <button 
                    onClick={() => toggleAccordion(advantage.id)}
                    className="w-full text-left flex items-start justify-between group focus:outline-none"
                  >
                    <div className="flex gap-4">
                        <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 ${
                            openId === advantage.id ? 'bg-gfi-leafGreen text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-gfi-leafGreen/20 group-hover:text-gfi-leafGreen'
                        }`}>
                            <CheckCircle size={14} strokeWidth={3} />
                        </div>
                        <div>
                            <h3 className={`text-xl font-bold transition-colors duration-300 ${
                                openId === advantage.id ? 'text-[#1a3680]' : 'text-gray-600 group-hover:text-[#1a3680]'
                            }`}>
                                {advantage.title}
                            </h3>
                            <p className="text-sm text-gfi-leafGreen font-medium mt-1">
                                {advantage.subtitle}
                            </p>
                        </div>
                    </div>
                    <div className={`transform transition-transform duration-300 text-gray-400 ${
                        openId === advantage.id ? 'rotate-180 text-[#1a3680]' : ''
                    }`}>
                        <ChevronDown size={20} />
                    </div>
                  </button>

                  <div 
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                      openId === advantage.id ? 'grid-rows-[1fr] mt-4' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden pl-10">
                      <p className="text-gray-600 leading-relaxed">
                        {advantage.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
                {/* Image */}
                <img 
                    src="/assets/who_we_are.jpg" 
                    alt="Production d'huile GFI" 
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a3680]/60 to-transparent opacity-60"></div>

                {/* Decorative Badge */}
                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-white/20 max-w-xs transform transition-transform duration-500 hover:-translate-y-2">
                    <p className="text-[#1a3680] font-bold text-lg mb-1">Qualité Premium</p>
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                           {[1,2,3,4,5].map(i => (
                               <div key={i} className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white flex items-center justify-center">
                                   <span className="text-[8px] font-bold text-yellow-800">★</span>
                               </div>
                           ))}
                        </div>
                        <span className="text-sm text-gray-500 font-medium">100% Satisfait</span>
                    </div>
                </div>
            </div>
            
            {/* Abstract Background Element */}
            <div className="absolute -z-10 top-1/2 right-0 transform translate-x-1/3 -translate-y-1/2 w-96 h-96 bg-gfi-leafGreen/10 rounded-full blur-3xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Advantages;
