import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Map as MapIcon, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

type CityData = {
  id: string;
  name: { fr: string; en: string; ar: string };
  status: 'active' | 'new';
  points: { fr: string; en: string; ar: string }[];
};

const locationsData: CityData[] = [
  {
    id: 'alger',
    name: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    status: 'active',
    points: [
      { fr: 'Sidi Yahia', en: 'Sidi Yahia', ar: 'سيدي يحيى' },
      { fr: 'Dely Brahim', en: 'Dely Brahim', ar: 'دالي إبراهيم' },
      { fr: 'Alger Centre', en: 'Algiers Center', ar: 'الجزائر الوسطى' },
      { fr: 'Didouche Mourad', en: 'Didouche Mourad', ar: 'ديدوش مراد' },
      { fr: 'Kouba', en: 'Kouba', ar: 'القبة' },
      { fr: 'Mohamadia', en: 'Mohammadia', ar: 'المحمدية' },
      { fr: 'El Biar', en: 'El Biar', ar: 'الأبيار' },
      { fr: 'Rouiba', en: 'Rouiba', ar: 'الرويبة' },
      { fr: 'Rahmania', en: 'Rahmania', ar: 'الرحمانية' },
    ],
  },
  {
    id: 'oran',
    name: { fr: 'Oran', en: 'Oran', ar: 'وهران' },
    status: 'active',
    points: [
      { fr: 'Bir el Djir', en: 'Bir el Djir', ar: 'بير الجير' },
      { fr: 'Gambetta', en: 'Gambetta', ar: 'قمبيطة' },
      { fr: 'Hassnaoui', en: 'Hassnaoui', ar: 'الحسناوي' },
      { fr: 'Es-Senia', en: 'Es-Senia', ar: 'السانية' },
      { fr: 'Arzew', en: 'Arzew', ar: 'أرزيو' },
      { fr: 'Centre ville', en: 'City Center', ar: 'وسط المدينة' },
      { fr: 'Lycée Pasteur', en: 'Lycée Pasteur', ar: 'ثانوية باستور' },
      { fr: 'Messerghine', en: 'Messerghine', ar: 'مسرغين' },
    ],
  },
  {
    id: 'constantine',
    name: { fr: 'Constantine', en: 'Constantine', ar: 'قسنطينة' },
    status: 'new',
    points: [
      { fr: 'Sidi Mabrouk', en: 'Sidi Mabrouk', ar: 'سيدي مبروك' },
      { fr: 'Nouvelle Ville Ali Mendjeli', en: 'Ali Mendjeli New City', ar: 'المدينة الجديدة علي منجلي' },
      { fr: 'Centre Ville', en: 'City Center', ar: 'وسط المدينة' },
    ],
  },
  {
    id: 'annaba',
    name: { fr: 'Annaba', en: 'Annaba', ar: 'عنابة' },
    status: 'new',
    points: [
      { fr: 'Centre Ville', en: 'City Center', ar: 'وسط المدينة' },
      { fr: 'Sidi Amar', en: 'Sidi Amar', ar: 'سيدي عمار' },
      { fr: 'El Bouni', en: 'El Bouni', ar: 'البوني' },
    ],
  },
  {
    id: 'tlemcen',
    name: { fr: 'Tlemcen', en: 'Tlemcen', ar: 'تلمسان' },
    status: 'new',
    points: [
      { fr: 'Centre Ville', en: 'City Center', ar: 'وسط المدينة' },
      { fr: 'Mansourah', en: 'Mansourah', ar: 'منصورة' },
      { fr: 'Imama', en: 'Imama', ar: 'إمامة' },
    ],
  }
];

const Locations = () => {
  const { language, t, isRtl } = useLanguage();
  const [activeCityId, setActiveCityId] = useState<string>(locationsData[0].id);

  const activeCity = locationsData.find(c => c.id === activeCityId) || locationsData[0];

  const titleText = t('locations', 'title');
  const descText = t('locations', 'desc');

  return (
    <section id="locations" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column - Cities list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex flex-col h-full"
          >
            <div className="mb-8">
              <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm flex items-center gap-2">
                <MapIcon className="h-4 w-4" />
                {titleText}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">
                {descText.split('.')[0] || "Trouvez la borne la plus proche"}.
              </h2>
              <p className="text-slate-600">
                {descText.split('.')[1] || "Sélectionnez une ville pour découvrir nos points."}
              </p>
            </div>

            <div className="flex flex-col gap-3 flex-grow">
              {locationsData.map((city) => (
                <button
                  key={city.id}
                  onClick={() => setActiveCityId(city.id)}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 border ${
                    activeCityId === city.id
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-lg">{city.name[language]}</span>
                    <span className={`text-xs mt-1 px-2 py-0.5 rounded-full ${
                      activeCityId === city.id 
                        ? 'bg-emerald-500/50 text-emerald-50' 
                        : city.status === 'active' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-blue-100 text-blue-700'
                    }`}>
                      {city.status === 'active' ? t('locations', 'active') : t('locations', 'new')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm ${activeCityId === city.id ? 'text-emerald-100' : 'text-slate-500'}`}>
                      {city.points.length} {t('locations', 'points')}
                    </span>
                    <ChevronRight className={`h-5 w-5 ${activeCityId === city.id ? 'text-white' : 'text-slate-400'} ${isRtl ? 'rotate-180' : ''}`} />
                  </div>
                </button>
              ))}
            </div>

            <button className="mt-8 flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-slate-800 text-white px-6 py-4 rounded-xl font-medium transition-colors">
              <Navigation className="h-5 w-5" />
              {t('locations', 'btn')}
            </button>
          </motion.div>

          {/* Right Column - Map & Points List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl flex flex-col relative h-[600px]"
          >
            {/* Map Header */}
            <div className="bg-slate-900 text-white p-6 flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-500/20 p-2 rounded-lg">
                  <MapPin className="h-6 w-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-xl">{activeCity.name[language]}</h3>
                  <p className="text-slate-400 text-sm">{activeCity.points.length} {t('locations', 'points')} {t('locations', 'active').toLowerCase()}s</p>
                </div>
              </div>
            </div>

            {/* List of points overlaying the map background */}
            <div className="relative flex-grow bg-slate-100 overflow-hidden">
              {/* Fake Map Background */}
              <div className="absolute inset-0 opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Map background" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Points Grid inside scrollable area */}
              <div className="absolute inset-0 overflow-y-auto p-6 scrollbar-hide">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeCity.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="grid sm:grid-cols-2 gap-4"
                  >
                    {activeCity.points.map((point, index) => (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        key={index} 
                        className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-emerald-100 hover:border-emerald-300 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-emerald-50 p-2 rounded-full text-emerald-600 mt-1 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                            <MapPin className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-slate-800 text-[15px]">{point[language]}</h4>
                            <div className="flex items-center justify-between mt-2">
                              <p className="text-xs text-slate-500 font-medium">{t('locations', 'open')}</p>
                              <span className="text-emerald-600 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                {t('locations', 'go')}
                                <ChevronRight className={`h-3 w-3 ${isRtl ? 'rotate-180' : ''}`} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Locations;