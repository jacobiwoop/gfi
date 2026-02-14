import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment delay
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate('/confirmation');
    }, 2000);
  };

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <h1 className="text-3xl font-bold text-gfi-blue mb-8">Paiement Sécurisé</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form */}
          <div className="flex-1">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping */}
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <Truck className="w-6 h-6 text-gfi-leafGreen" />
                  <h2 className="text-xl font-bold text-gfi-blue">Informations de livraison</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Prénom" className="p-3 border rounded-lg focus:ring-2 focus:ring-gfi-leafGreen outline-none" />
                  <input required type="text" placeholder="Nom" className="p-3 border rounded-lg focus:ring-2 focus:ring-gfi-leafGreen outline-none" />
                  <input required type="email" placeholder="Email" className="p-3 border rounded-lg focus:ring-2 focus:ring-gfi-leafGreen outline-none md:col-span-2" />
                  <input required type="text" placeholder="Adresse" className="p-3 border rounded-lg focus:ring-2 focus:ring-gfi-leafGreen outline-none md:col-span-2" />
                  <input required type="text" placeholder="Ville" className="p-3 border rounded-lg focus:ring-2 focus:ring-gfi-leafGreen outline-none" />
                  <input required type="text" placeholder="Code Postal" className="p-3 border rounded-lg focus:ring-2 focus:ring-gfi-leafGreen outline-none" />
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-gfi-leafGreen" />
                  <h2 className="text-xl font-bold text-gfi-blue">Paiement</h2>
                </div>
                <div className="space-y-4">
                   <div className="p-3 border rounded-lg focus-within:ring-2 focus-within:ring-gfi-leafGreen">
                      <label className="text-xs text-gray-400 block mb-1">Numéro de carte</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full outline-none font-mono" />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 border rounded-lg focus-within:ring-2 focus-within:ring-gfi-leafGreen">
                          <label className="text-xs text-gray-400 block mb-1">Expiration</label>
                          <input required type="text" placeholder="MM/YY" className="w-full outline-none font-mono" />
                      </div>
                      <div className="p-3 border rounded-lg focus-within:ring-2 focus-within:ring-gfi-leafGreen">
                          <label className="text-xs text-gray-400 block mb-1">CVC</label>
                          <input required type="text" placeholder="123" className="w-full outline-none font-mono" />
                      </div>
                   </div>
                </div>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:w-80">
            <div className="bg-gfi-blue text-white p-8 rounded-3xl sticky top-32">
              <h3 className="text-xl font-bold mb-6">Total à payer</h3>
              <div className="flex justify-between items-end mb-8">
                <span className="text-gray-400">Total TTC</span>
                <span className="text-3xl font-bold text-white">{cartTotal.toLocaleString()}€</span>
              </div>
              <button 
                type="submit" 
                form="checkout-form"
                disabled={isProcessing}
                className="w-full py-4 bg-gfi-redAccent text-white rounded-xl font-bold hover:bg-red-600 transition-colors shadow-lg shadow-black/20 disabled:opacity-70 flex justify-center items-center"
              >
                {isProcessing ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  "Confirmer la commande"
                )}
              </button>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <CheckCircle className="w-3 h-3" /> Paiement 100% sécurisé
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
