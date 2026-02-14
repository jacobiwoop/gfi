import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gfi-darkGreen via-emerald-800 to-gfi-blue relative overflow-hidden">
        {/* Abstract shapes overlay */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gfi-redAccent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center opacity-0 animate-fade-in-up">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Venez explorer nos huiles de qualité.
        </h2>
        <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Nous avons hâte de vous recevoir !
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contact" className="px-8 py-4 bg-white text-gfi-darkGreen font-bold rounded-full hover:bg-gfi-redAccent hover:text-white transition-colors shadow-lg shadow-black/20 inline-block">
            Contactez-nous
          </Link>
          <Link to="/shop" className="group px-8 py-4 bg-transparent border border-emerald-400 text-white font-semibold rounded-full hover:bg-white/10 transition-colors flex items-center justify-center gap-2 inline-flex">
            Découvrir nos huiles
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-gfi-lightBlue" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;