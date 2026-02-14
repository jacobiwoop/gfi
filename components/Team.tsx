import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';
import { TeamMember } from '../types';

const teamMembers: TeamMember[] = [
  { 
    id: 1, 
    name: 'Jean-Marc Dossou', 
    role: 'Directeur Général', 
    bio: 'Visionnaire et stratège, il pilote le développement de GFI vers de nouveaux marchés internationaux.', 
    imageUrl: 'https://picsum.photos/400/400?random=10' 
  },
  { 
    id: 2, 
    name: 'Mariam Kéita', 
    role: 'Directrice des Opérations', 
    bio: 'Experte en logistique industrielle, elle assure la fluidité de la chaîne de production et d\'approvisionnement.', 
    imageUrl: 'https://picsum.photos/400/400?random=11' 
  },
  { 
    id: 3, 
    name: 'Alain Hounkpatin', 
    role: 'Responsable Qualité', 
    bio: 'Garant des normes ISO et de la conformité, il veille à l\'excellence de chaque goutte d\'huile produite.', 
    imageUrl: 'https://picsum.photos/400/400?random=12' 
  },
  { 
    id: 4, 
    name: 'Dr. Solange Mensah', 
    role: 'Responsable R&D', 
    bio: 'Ingénieure agronome passionnée, elle développe de nouveaux procédés d\'extraction respectueux de l\'environnement.', 
    imageUrl: 'https://picsum.photos/400/400?random=13' 
  },
];

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 opacity-0 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gfi-blue">Notre Équipe Dirigeante</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Des experts engagés pour une industrie durable et performante.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={member.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gfi-blue/40 group-hover:bg-gfi-darkGreen/80 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <a href="#" className="p-2 bg-white rounded-full text-gfi-blue hover:bg-gfi-lightBlue hover:text-white transition-colors">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 bg-white rounded-full text-gfi-blue hover:bg-gfi-redAccent hover:text-white transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                </div>
              </div>
              <div className="p-6 text-center">
                <h4 className="text-lg font-bold text-gfi-blue">{member.name}</h4>
                <p className="text-sm font-medium text-gfi-leafGreen mb-3">{member.role}</p>
                <p className="text-sm text-gray-500 line-clamp-2">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;