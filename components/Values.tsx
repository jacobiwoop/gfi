import React from 'react';
import { Leaf, Users, ShieldCheck, Lightbulb, Eye } from 'lucide-react';

const Values: React.FC = () => {
  const values = [
    {
      icon: Leaf,
      title: "Durabilité",
      description: "Respect de l’environnement et valorisation des ressources naturelles du pays.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Users,
      title: "Partenariat",
      description: "Collaboration étroite avec les agriculteurs et acteurs locaux.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: ShieldCheck,
      title: "Qualité Certifiée",
      description: "Des huiles pures, extraites à froid, contrôlées et conformes aux standards internationaux.",
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      icon: Lightbulb,
      title: "Innovation Constante",
      description: "Nous modernisons continuellement nos techniques d’extraction pour offrir des produits toujours plus performants, sains et respectueux de la nature.",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: Eye,
      title: "Transparence",
      description: "Un processus clair, maîtrisé et contrôlé de la graine jusqu’à l’huile.",
      color: "bg-indigo-100 text-indigo-600"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gfi-blue mb-6">Nos Valeurs</h2>
          <p className="text-gray-600 text-lg">
            Les piliers qui guident chacune de nos actions et garantissent l'excellence de nos produits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className={`p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white ${index === 3 || index === 4 ? 'lg:col-span-1.5' : ''}`} // Simple logic to center last 2 items if needed, or just standard grid
            >
              <div className={`w-16 h-16 rounded-2xl ${value.color} flex items-center justify-center mb-6`}>
                <value.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gfi-blue mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {value.title === "Durabilité" || value.title === "Transparence" ? `"${value.description}"` : value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;