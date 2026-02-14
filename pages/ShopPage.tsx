import React from 'react';
import { ShoppingBag, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

// Extended product list for the shop
const allProducts: Product[] = [
  { id: 1, name: 'Engrais Bio-Activateur', category: 'Nutrition', price: '450€', priceValue: 450, image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: 'Irrigation SmartFlow IoT', category: 'Technologie', price: '2,400€', priceValue: 2400, image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: 'Semences Hybrides F1', category: 'Semences', price: '85€', priceValue: 85, image: 'https://images.unsplash.com/photo-1471193945509-9adadd0974ce?auto=format&fit=crop&w=400&q=80' },
  { id: 4, name: 'Drone de Surveillance', category: 'Équipement', price: '1,200€', priceValue: 1200, image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=400&q=80' },
  { id: 5, name: 'Kit Solaire Autonome', category: 'Énergie', price: '3,500€', priceValue: 3500, image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80' },
  { id: 6, name: 'Capteurs Sol HumiTest', category: 'Technologie', price: '250€', priceValue: 250, image: 'https://images.unsplash.com/photo-1615811361263-41f7440b4728?auto=format&fit=crop&w=400&q=80' },
];

const ShopPage: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gfi-blue mb-4">Notre Boutique</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Équipez-vous avec les meilleures technologies et intrants pour une industrie durable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="relative h-64 rounded-xl overflow-hidden mb-4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gfi-darkGreen uppercase tracking-wide">
                  {product.category}
                </div>
              </div>
              
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gfi-blue">{product.name}</h3>
                <span className="text-lg font-bold text-gfi-redAccent">{product.price}</span>
              </div>
              
              <p className="text-gray-500 text-sm mb-6 flex-grow">
                Solution certifiée GFI pour une performance optimale.
              </p>

              <button 
                onClick={() => addToCart(product)}
                className="w-full py-3 bg-gfi-blue text-white rounded-xl font-semibold hover:bg-gfi-redAccent transition-colors flex items-center justify-center gap-2 active:scale-95"
              >
                <Plus className="w-4 h-4" /> Ajouter au Panier
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
