import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="flex-1 relative w-full">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-square">
              <img 
                src="/assets/who_we_are.jpg" 
                alt="Nature reflection" 
                className="w-full h-full object-cover"
              />
              
              {/* Quote Card */}
              <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-lg max-w-xs animate-fade-in-up delay-300">
                <p className="text-xl font-serif italic text-gfi-darkGreen mb-2">"La nature est notre modèle."</p>
                <p className="text-xs text-gray-400 text-right uppercase tracking-wide">— Sarah Jenkins, CTO</p>
              </div>
            </div>
            
            {/* Background blur effect */}
            <div className="absolute -top-10 -left-10 w-full h-full bg-gfi-leafGreen/10 rounded-[2.5rem] -z-10 blur-3xl"></div>
          </div>

          {/* Content Side */}
          <div className="flex-1">
            <h2 className="text-gfi-redAccent font-bold text-5xl md:text-6xl mb-4 uppercase tracking-tighter">
              QUI SOMMES-NOUS ?
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gfi-blue mb-8 leading-tight">
              Des huiles naturelles de <span className="text-gfi-leafGreen">première qualité</span>.
            </h3>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              GFI SARL est une entreprise agro-industrielle spécialisée dans la transformation de graines oléagineuses locales. Grâce à des procédés maîtrisés, notamment la pression à froid, nous produisons des huiles pures, riches en nutriments et adaptées aux besoins des ménages, des artisans cosmétiques, des salons de bien-être et des industries de transformation.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Notre engagement repose sur trois piliers : la qualité, la traçabilité et la valorisation des ressources agricoles béninoises, afin de répondre durablement aux exigences des marchés locaux, régionaux et internationaux.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                'Qualité certifiée', 
                'Traçabilité garantie', 
                'Valorisation des ressources'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gfi-redAccent" />
                  <span className="text-gfi-blue font-semibold">{item}</span>
                </li>
              ))}
            </ul>

            <Link 
              to="/about"
              className="inline-block px-8 py-3 bg-transparent border-2 border-gfi-darkGreen text-gfi-darkGreen font-bold rounded-lg hover:bg-gfi-darkGreen hover:text-white transition-all"
            >
              Découvrir notre vision
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;