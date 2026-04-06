import { Leaf } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Recycle<span className="text-emerald-500">&</span>Earn
              </span>
            </div>
            <p className="text-slate-400 mb-6">
              {t('footer', 'desc')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">X</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">FB</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">IG</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">IN</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">Présentation</a></li>
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Prestations</a></li>
              <li><a href="#locations" className="hover:text-emerald-400 transition-colors">Sites</a></li>
              <li><a href="#partners" className="hover:text-emerald-400 transition-colors">Partenaires</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Légal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Conditions Générales d'Utilisation</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Mentions Légales</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Restez informé de nos nouveautés.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-slate-800 border-slate-700 text-white px-3 py-2 rounded-l-md w-full focus:outline-none focus:border-emerald-500"
              />
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-r-md transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Recycle&Earn. {t('footer', 'rights')}</p>
          <div className="flex items-center gap-2">
            <span>Made with <span className="text-emerald-500">💚</span> in Algeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;