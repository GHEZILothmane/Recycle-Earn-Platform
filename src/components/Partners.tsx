import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const partnersData = {
  inst: [
    { name: "Ministère de l'Environnement", logo: "🇩🇿" },
    { name: "AND", logo: "🏢", desc: "Agence Nationale des Déchets" },
    { name: "APRUE", logo: "⚡" },
  ],
  telecom: [
    { name: "Ooredoo", logo: "🔴" },
    { name: "Djezzy", logo: "📱" },
    { name: "Mobilis", logo: "🔵" },
    { name: "Algérie Télécom", logo: "🌐" }
  ],
  industry: [
    { name: "Cevital", logo: "🏭" },
    { name: "Sonatrach", logo: "🛢️" },
    { name: "Naftal", logo: "⛽" },
    { name: "Ifri", logo: "💧" },
    { name: "Rouiba", logo: "🧃" },
    { name: "Candia", logo: "🥛" }
  ]
};

const Partners = () => {
  const { t } = useLanguage();

  const CategorySection = ({ title, items, delay }: { title: string, items: any[], delay: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="mb-12"
    >
      <h3 className="text-xl font-bold text-slate-700 mb-6 text-center">{title}</h3>
      <div className="flex flex-wrap justify-center gap-6">
        {items.map((partner, index) => (
          <div 
            key={index}
            className="group flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-emerald-200 transition-all min-w-[160px]"
          >
            <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{partner.logo}</span>
            <span className="font-semibold text-slate-800 text-center">{partner.name}</span>
            {partner.desc && <span className="text-xs text-slate-500 mt-1">{partner.desc}</span>}
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="partners" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('partners', 'title')}</h2>
            <p className="text-lg text-slate-600">
              {t('partners', 'subtitle')}
            </p>
          </motion.div>
        </div>

        <CategorySection title={t('partners', 'inst')} items={partnersData.inst} delay={0.1} />
        <CategorySection title={t('partners', 'telecom')} items={partnersData.telecom} delay={0.2} />
        <CategorySection title={t('partners', 'industry')} items={partnersData.industry} delay={0.3} />

        {/* Call to action for partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-emerald-50 border border-emerald-100 rounded-2xl p-8 max-w-2xl">
            <h4 className="text-xl font-bold text-emerald-800 mb-2">Devenir Partenaire ?</h4>
            <p className="text-emerald-600 mb-6">Associez votre marque à l'initiative écologique la plus innovante d'Algérie.</p>
            <a href="#contact" className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-8 py-3 rounded-full transition-colors">
              Contactez-nous
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;