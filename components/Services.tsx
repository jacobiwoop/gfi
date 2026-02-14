import React from 'react';
import { Home, Palette, Sparkles, Factory } from 'lucide-react';
import { Service } from '../types';

const servicesData: Service[] = [
  { 
    id: 1, 
    title: 'Ménages', 
    description: 'Des huiles pures et nutritives pour la cuisine quotidienne et les soins familiaux.',
    icon: Home 
  },
  { 
    id: 2, 
    title: 'Artisans Cosmétiques', 
    description: 'Une matière première d\'exception pour la création de savons, crèmes et baumes naturels.',
    icon: Palette 
  },
  { 
    id: 3, 
    title: 'Salons de Bien-être', 
    description: 'Des huiles de massage et de soin idéales pour les professionnels du spa et de la détente.',
    icon: Sparkles 
  },
  { 
    id: 4, 
    title: 'Industries de Transformation', 
    description: 'Approvisionnement en vrac pour les industries agroalimentaires et cosmétiques.',
    icon: Factory 
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in-up">
          <h2 className="text-base font-semibold text-gfi-leafGreen tracking-widest uppercase mb-2">Nos Marchés</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gfi-blue mb-4">Des Solutions Adaptées</h3>
          <p className="text-gray-600">
            Nous répondons aux besoins spécifiques de chaque secteur avec des produits sur mesure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <div 
              key={service.id} 
              className="relative group opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Back Card 2 (Blue - Furthest Back) */}
              <div className="absolute inset-0 bg-gfi-blue rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out transform group-hover:translate-x-4 group-hover:translate-y-4 group-hover:rotate-6 -z-20"></div>

              {/* Back Card 1 (Red - Middle Back) */}
              <div className="absolute inset-0 bg-gfi-redAccent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out transform group-hover:translate-x-2 group-hover:translate-y-2 group-hover:rotate-3 -z-10"></div>

              {/* Main Card Content */}
              <div className="bg-white rounded-2xl p-8 shadow-sm group-hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-transparent h-full flex flex-col relative z-10 transform group-hover:-translate-y-2">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gfi-darkGreen transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-gfi-blue group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h4 className="text-xl font-bold text-gfi-blue mb-3 group-hover:text-gfi-darkGreen transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                
                {/* Red Loading Bar - Solid color on hover */}
                <div className="mt-auto w-8 h-1.5 bg-gfi-leafGreen/30 rounded-full group-hover:w-full group-hover:bg-gfi-redAccent transition-all duration-500 ease-out"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;