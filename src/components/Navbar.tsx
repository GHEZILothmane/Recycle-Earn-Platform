import { useState, useEffect } from 'react';
import { Menu, X, Leaf, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../translations';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const { t, language, setLanguage, isRtl } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  const navLinks = [
    { name: t('nav', 'home'), href: '#home' },
    { name: t('nav', 'about'), href: '#about' },
    { name: t('nav', 'services'), href: '#services' },
    { name: t('nav', 'locations'), href: '#locations' },
    { name: t('nav', 'partners'), href: '#partners' },
    { name: t('nav', 'news'), href: '#news' },
    { name: t('nav', 'contact'), href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-md py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-emerald-500 p-2 rounded-lg group-hover:bg-emerald-600 transition-colors">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-800">
                Recycle<span className="text-emerald-500">&</span>Earn
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-slate-600 hover:text-emerald-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1 text-slate-600 hover:text-emerald-500 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span className="uppercase">{language}</span>
              </button>
              
              {isLangMenuOpen && (
                <div className={`absolute top-full mt-2 w-32 bg-white rounded-md shadow-lg py-1 border border-slate-100 ${isRtl ? 'left-0' : 'right-0'}`}>
                  <button onClick={() => changeLanguage('fr')} className={`block w-full text-${isRtl ? 'right' : 'left'} px-4 py-2 text-sm ${language === 'fr' ? 'text-emerald-500 font-medium bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'}`}>Français</button>
                  <button onClick={() => changeLanguage('en')} className={`block w-full text-${isRtl ? 'right' : 'left'} px-4 py-2 text-sm ${language === 'en' ? 'text-emerald-500 font-medium bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'}`}>English</button>
                  <button onClick={() => changeLanguage('ar')} className={`block w-full text-${isRtl ? 'right' : 'left'} px-4 py-2 text-sm ${language === 'ar' ? 'text-emerald-500 font-medium bg-emerald-50' : 'text-slate-700 hover:bg-slate-50'}`}>العربية</button>
                </div>
              )}
            </div>

            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-sm shadow-emerald-200">
              {t('nav', 'login')}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Mobile Lang Switcher */}
             <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1 text-slate-600 p-2"
              >
                <Globe className="h-5 w-5" />
              </button>
              
              {isLangMenuOpen && (
                <div className={`absolute top-full mt-2 w-32 bg-white rounded-md shadow-lg py-1 border border-slate-100 ${isRtl ? 'left-0' : 'right-0'}`}>
                  <button onClick={() => changeLanguage('fr')} className={`block w-full text-${isRtl ? 'right' : 'left'} px-4 py-2 text-sm ${language === 'fr' ? 'text-emerald-500' : 'text-slate-700'}`}>Français</button>
                  <button onClick={() => changeLanguage('en')} className={`block w-full text-${isRtl ? 'right' : 'left'} px-4 py-2 text-sm ${language === 'en' ? 'text-emerald-500' : 'text-slate-700'}`}>English</button>
                  <button onClick={() => changeLanguage('ar')} className={`block w-full text-${isRtl ? 'right' : 'left'} px-4 py-2 text-sm ${language === 'ar' ? 'text-emerald-500' : 'text-slate-700'}`}>العربية</button>
                </div>
              )}
            </div>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-emerald-500 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-emerald-500 hover:bg-emerald-50"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-md text-base font-medium transition-colors">
              {t('nav', 'login')}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;