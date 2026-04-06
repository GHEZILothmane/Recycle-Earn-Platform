import { motion } from 'framer-motion';
import { MapPin, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t, isRtl } = useLanguage();

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-emerald-50/60 blur-3xl" />
        <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-teal-50/60 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`max-w-2xl ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold mb-6`}>
              <span className="animate-pulse">🌱</span> 
              {t('hero', 'badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              {t('hero', 'title1')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                {t('hero', 'title2')}
              </span> {t('hero', 'title3')}
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed">
              {t('hero', 'subtitle')}
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 ${isRtl ? 'justify-end' : ''}`}>
              <button className={`flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-emerald-200 hover:shadow-xl hover:-translate-y-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <MapPin className="h-5 w-5" />
                {t('hero', 'cta1')}
              </button>
              <button className={`flex items-center justify-center gap-2 bg-white border-2 border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-600 px-8 py-4 rounded-full text-lg font-medium transition-all hover:bg-emerald-50 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <Play className="h-5 w-5" />
                {t('hero', 'cta2')}
              </button>
            </div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Image Circle Container */}
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-teal-300 rounded-full shadow-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Recycling Process" 
                  className="w-full h-full object-cover opacity-90 mix-blend-overlay"
                />
              </div>
              
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute top-10 ${isRtl ? '-left-6' : '-right-6'} bg-white p-4 rounded-2xl shadow-xl border border-slate-100`}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-100 p-2 rounded-full">
                    <span className="text-xl">💰</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Récompenses</p>
                    <p className="text-sm font-bold text-slate-800">+2500 DZD gagnés</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute bottom-20 ${isRtl ? '-right-8' : '-left-8'} bg-white p-4 rounded-2xl shadow-xl border border-slate-100`}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-teal-100 p-2 rounded-full">
                    <span className="text-xl">♻️</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Impact</p>
                    <p className="text-sm font-bold text-slate-800">45 kg recyclés</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;