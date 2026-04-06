import { motion } from 'framer-motion';
import { Home, Building2, GraduationCap, Truck, ShieldCheck, Gift } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
  const { isRtl } = useLanguage();
  const services = [
    {
      icon: <Home className="h-6 w-6 text-emerald-500" />,
      title: "Particuliers",
      desc: "Trouvez la borne intelligente la plus proche, déposez vos déchets triés et cumulez des points sur votre compte personnel."
    },
    {
      icon: <Building2 className="h-6 w-6 text-emerald-500" />,
      title: "Entreprises (B2B)",
      desc: "Solutions de collecte dédiées aux bureaux avec reporting ESG, bilans carbone et valorisation des déchets d'entreprise."
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-emerald-500" />,
      title: "Écoles & Universités",
      desc: "Programmes éducatifs et installation de bacs intelligents pour sensibiliser la jeunesse algérienne au tri sélectif."
    },
    {
      icon: <Truck className="h-6 w-6 text-emerald-500" />,
      title: "Collecte à Domicile",
      desc: "Service Premium pour l'enlèvement de gros volumes de déchets recyclables ou électroniques directement chez vous."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-500" />,
      title: "Traçabilité 100%",
      desc: "Chaque kilo collecté est suivi numériquement jusqu'au centre de traitement partenaire (AND) garantissant un recyclage effectif."
    },
    {
      icon: <Gift className="h-6 w-6 text-emerald-500" />,
      title: "Programme de Fidélité",
      desc: "Convertissez vos points en Flexy (Ooredoo, Djezzy, Mobilis), bons d'achat, ou faites des dons à des associations."
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-slate-900 mb-4"
          >
            Nos Prestations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Des solutions sur mesure pour chaque acteur de la société afin de créer un écosystème de recyclage efficace.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-emerald-200 transition-all ${isRtl ? 'text-right' : 'text-left'}`}
            >
              <div className={`w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 ${isRtl ? 'ml-auto' : ''}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;