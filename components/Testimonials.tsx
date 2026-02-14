import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Aïcha Diallo",
    role: "Créatrice de Cosmétiques Bio",
    content: "La pureté des huiles GFI, notamment le beurre de karité et l'huile de baobab, est la clé de la qualité de mes savons et crèmes. Une fierté locale !",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Mr. Koffi Mensah",
    role: "Directeur Production, AgroBenin",
    content: "La régularité et la traçabilité des approvisionnements en vrac sont irréprochables. Un partenaire industriel fiable pour nos besoins de transformation.",
    avatar: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Mme. Yvette C.",
    role: "Gérante, Spa & Bien-être Cotonou",
    content: "Mes clientes adorent les massages à l'huile de moringa et de sésame. La texture est parfaite et l'odeur naturelle apaise immédiatement.",
    avatar: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 4,
    name: "Grâce A.",
    role: "Mère de famille",
    content: "J'utilise l'huile d'arachide et de sésame pour la cuisine de tous les jours. C'est sain, c'est local, et ça a du goût. Toute la famille apprécie.",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=150&q=80"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#EAFBF3] overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gfi-blue mb-6">Ils nous font confiance</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          La satisfaction de nos partenaires est notre plus belle réussite. Découvrez leurs retours d'expérience.
        </p>
      </div>

      <div className="relative w-full">
        {/* Gradient Masks to fade edges */}
        <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#EAFBF3] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#EAFBF3] to-transparent z-10 pointer-events-none"></div>

        {/* Scroll Track */}
        <div className="flex gap-8 w-max animate-scroll pl-6">
          {/* First Set */}
          {testimonials.map((t) => (
             <TestimonialCard key={t.id} data={t} />
          ))}
          {/* Duplicate Set for Infinite Loop */}
          {testimonials.map((t) => (
             <TestimonialCard key={`dup-${t.id}`} data={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<{ data: Testimonial }> = ({ data }) => (
  <div className="w-[350px] md:w-[450px] bg-white p-8 rounded-[2rem] shadow-sm flex-shrink-0 flex flex-col hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="flex justify-between items-start mb-6">
       <div className="flex gap-1 text-yellow-400">
         {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-5 h-5 fill-current" />)}
       </div>
       <Quote className="w-8 h-8 text-gfi-leafGreen/20 fill-current" />
    </div>
    
    <p className="text-gray-600 italic mb-8 leading-relaxed flex-grow text-lg">"{data.content}"</p>
    
    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
      <img src={data.avatar} alt={data.name} className="w-14 h-14 rounded-full object-cover border-2 border-gfi-leafGreen p-0.5" />
      <div>
        <h4 className="font-bold text-gfi-blue text-lg">{data.name}</h4>
        <p className="text-xs text-gfi-leafGreen font-bold uppercase tracking-wide">{data.role}</p>
      </div>
    </div>
  </div>
);

export default Testimonials;