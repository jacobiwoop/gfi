import React from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/assets/logo.png" alt="GFI Industries" className="h-12 w-auto brightness-0 invert" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Huiles pures, nature intacte. Des Huiles Naturelles 100% Pures et Locales de moringa, sésame, neem, baobab, ricin, tournesol et souchet.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Navigation</h4>
            <ul className="space-y-3">
              {['Accueil', 'Nos huiles', 'A propos', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Nos Huiles Phares</h4>
            <ul className="space-y-3">
              {['Huile de Moringa', 'Huile de Baobab', 'Huile de Neem', 'Huile de Sésame'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contactez-nous</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Parakou, Quartier Gannou<br />République du Bénin</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>+229 97 00 00 00</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>contact@gfi-sarl.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Général des Fermes Industry. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 text-sm hover:text-white">Politique de confidentialité</a>
            <a href="#" className="text-slate-500 text-sm hover:text-white">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;