import React from 'react';
import { ArrowRight, PlayCircle, Star, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-10 md:pt-36 md:pb-12 px-4 md:px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* Main Hero Card */}
        <div className="relative bg-[#EAFBF3] rounded-[3rem] p-8 md:p-16 overflow-hidden shadow-sm">
          
          {/* Decorative Star/Sparkle Top Left */}
          <div className="absolute top-8 left-1/2 md:left-[55%] text-gfi-leafGreen animate-pulse">
            <Star className="w-12 h-12 fill-white stroke-gfi-leafGreen" strokeWidth={1.5} />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Left Content */}
            <div className="flex-1 z-10">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gfi-blue leading-[1.1] mb-6 tracking-tight">
                <span className="font-serif italic text-gfi-darkGreen pr-2 block mb-2">Huiles pures, nature intacte</span>
                GFI SARL - <br />
                Général des Fermes
              </h1>
              
              <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-lg">
                Des Huiles Naturelles 100% Pures et Locales de moringa, sésame, neem, baobab, ricin, tournesol et souchet, destinées aux marchés locaux, régionaux et internationaux.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/shop" className="px-8 py-4 text-base font-semibold text-white bg-gfi-blue rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 hover:-translate-y-1 block text-center sm:inline-block">
                  Explorez notre gamme
                </a>
              </div>

              {/* Small social proof text */}
              <div className="mt-8 flex items-center gap-2 text-sm text-gray-500 font-medium">
                <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-[#EAFBF3] overflow-hidden">
                       <img src={`https://picsum.photos/50/50?random=${i+20}`} alt="User" />
                     </div>
                   ))}
                </div>
                <span>Trusted by 500+ partners globally.</span>
              </div>
            </div>

            {/* Right Visual */}
            <div className="flex-1 relative w-full flex justify-center lg:justify-end">
              
              {/* Image Container with organic border radius */}
              <div className="relative w-full max-w-md aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
                {/* Decorative Line */}
                <div className="absolute -top-4 -left-4 w-full h-full border border-gfi-darkGreen/20 rounded-[3rem] rounded-tr-[5rem] z-0 hidden md:block transform -rotate-3"></div>

                <div className="relative z-10 w-full h-full rounded-[2.5rem] rounded-tr-[5rem] overflow-hidden shadow-2xl">
                  <img 
                    src="/assets/hero.webp" 
                    alt="Industrial Innovation" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gfi-blue/30 to-transparent mix-blend-multiply"></div>
                </div>

                {/* Floating Badge 1 - Top Right */}
                <div className="absolute top-12 -right-4 md:-right-12 z-20 bg-white py-3 px-6 rounded-full shadow-lg border border-gray-100 flex items-center gap-2 animate-bounce-slow">
                  <Sparkles className="w-4 h-4 text-gfi-leafGreen" />
                  <span className="text-sm font-bold text-gfi-blue">100% Naturel</span>
                </div>

                {/* Floating Badge 2 - Bottom Left */}
                <div className="absolute bottom-20 -left-4 md:-left-12 z-20 bg-white py-3 px-6 rounded-full shadow-lg border border-gray-100 flex items-center gap-2 animate-bounce-slow delay-300">
                  <span className="text-sm font-bold text-gfi-blue">Production Locale</span>
                </div>

                {/* Floating Badge 3 - Bottom Right */}
                <div className="absolute -bottom-6 right-8 z-20 bg-white py-3 px-6 rounded-full shadow-lg border border-gray-100 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-gfi-redAccent"></div>
                   <span className="text-sm font-bold text-gfi-blue">Qualité Premium</span>
                </div>
                
                {/* Decorative Star Bottom Right of Image */}
                 <div className="absolute -bottom-10 -right-8 text-gfi-redAccent hidden md:block">
                    <Star className="w-10 h-10 fill-white stroke-gfi-redAccent" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;