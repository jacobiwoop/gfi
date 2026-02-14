import React, { useState } from 'react';
import { Bookmark, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { Link } from 'react-router-dom';

interface ProductWithDesc extends Product {
  description: string;
}

const products: ProductWithDesc[] = [
  {
    id: 1,
    name: 'Huile de Moringa',
    category: 'Huiles Naturelles',
    price: '5 000 FCFA',
    priceValue: 5000,
    image: '/assets/moringa_oil.webp',
    description: 'Riche en vitamines et antioxydants, elle nourrit, protège et revitalise la peau et les cheveux.'
  },
  {
    id: 2,
    name: 'Huile de Baobab',
    category: 'Huiles Naturelles',
    price: '4 000 FCFA',
    priceValue: 4000,
    image: '/assets/baobab_oil.webp',
    description: 'Cicatrisante et adoucissante, elle est parfaite pour les peaux sèches et aide à prévenir les vergetures.'
  },
  {
    id: 3,
    name: 'Huile de Neem',
    category: 'Huiles Naturelles',
    price: '60 000 FCFA',
    priceValue: 60000,
    image: '/assets/neem_oil.webp',
    description: 'Connue pour ses propriétés antibactériennes et antifongiques, idéale pour traiter les problèmes de peau.'
  },
  {
    id: 4,
    name: 'Huile de Sésame',
    category: 'Huiles Naturelles',
    price: '80 000 FCFA',
    priceValue: 80000,
    image: '/assets/sesame_oil.webp',
    description: 'Régénérante et riche en acides gras essentiels, elle protège la peau du vieillissement et des UV.'
  }
];

const Products: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16 opacity-0 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold text-gfi-blue font-serif">Nos Essentiels</h2>
            <div className="w-20 h-1 bg-gfi-green mx-auto mt-6 rounded-full"></div>
        </div>
        
        {/* Accordion Container */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-[600px] h-auto w-full max-w-7xl mx-auto">
            {products.map((product) => (
                <div 
                    key={product.id} 
                    className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-in-out group ${
                        activeId === product.id ? 'lg:flex-[3] h-[500px] lg:h-auto' : 'lg:flex-1 h-24 lg:h-auto'
                    } flex-1 min-h-[400px] lg:min-h-0`}
                    onMouseEnter={() => setActiveId(product.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={() => setActiveId(activeId === product.id ? null : product.id)}
                >
                    {/* Background Image */}
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 transition-opacity duration-500 ${activeId === product.id ? 'opacity-90' : 'opacity-60'}`}></div>

                    {/* Content Container */}
                    <div className="relative h-full flex flex-col justify-end p-8 z-10 text-white">
                        
                        {/* Always visible header elements */}
                        <div className="absolute top-6 left-6 z-20">
                             <span className="font-bold text-white text-lg bg-black/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-sm">
                                {product.price}
                            </span>
                        </div>

                        {/* Expandable Content */}
                        <div className="transform transition-all duration-500 ease-in-out translate-y-0">
                            <span className="text-xs font-bold text-gfi-green uppercase tracking-wider mb-2 block">
                                {product.category}
                            </span>
                            <h3 className="text-3xl font-bold mb-4 leading-tight group-hover:text-gfi-green transition-colors">
                                {product.name}
                            </h3>

                            {/* Description Panel - Reveals on Expand */}
                            <div className={`overflow-hidden transition-all duration-700 ease-in-out ${
                                activeId === product.id ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                            }`}>
                                <p className="text-gray-200 text-base leading-relaxed mb-6 max-w-md border-l-2 border-gfi-green pl-4">
                                    {product.description}
                                </p>

                                <Link to="/shop" className="inline-flex items-center gap-2 bg-gfi-green text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors shadow-lg hover:translate-x-1">
                                    Commander <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
