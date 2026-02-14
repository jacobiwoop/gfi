import React from 'react';
import History from '../components/History';
import Mission from '../components/Mission';
import Values from '../components/Values';
import Team from '../components/Team';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-0">
      {/* Custom Hero for About Page */}
      <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-gfi-darkGreen overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gfi-darkGreen/90 to-gfi-darkGreen/60"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl mx-auto">
                Valoriser les richesses oléagineuses du Bénin…
            </h1>
            <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                Une industrie locale, moderne et durable au service de la qualité.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-gfi-darkGreen font-bold rounded-full hover:bg-gfi-leafGreen hover:text-white transition-colors">
                <Mail className="w-5 h-5" /> Nous écrire
            </Link>
        </div>
      </div>

      <History /> {/* Replaces About (Who We Are) with History (Notre Histoire) */}
      <Mission /> {/* Mission & Vision */}
      <Values /> {/* Valeurs */}
      <Team /> {/* Leadership existing component */}
    </div>
  );
};

export default AboutPage;