import { motion } from 'framer-motion';
import { Target, Leaf, Award, Recycle } from 'lucide-react';

const About = () => {
  const steps = [
    {
      icon: <Recycle className="h-8 w-8 text-emerald-500" />,
      title: "1. Triez",
      desc: "Séparez vos déchets recyclables (plastique, aluminium, verre) à la maison ou au bureau."
    },
    {
      icon: <Target className="h-8 w-8 text-emerald-500" />,
      title: "2. Déposez",
      desc: "Trouvez la borne intelligente la plus proche et insérez vos déchets. La machine pèse et analyse."
    },
    {
      icon: <Award className="h-8 w-8 text-emerald-500" />,
      title: "3. Gagnez",
      desc: "Recevez instantanément vos points sur l'application, convertibles en Flexy ou bons d'achat."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-slate-900 mb-4"
          >
            Comment ça marche ?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Une solution simple et transparente pour encourager le recyclage en Algérie, tout en récompensant les écocitoyens.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-emerald-100 via-emerald-300 to-emerald-100 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-sm border border-slate-50"
            >
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
              <p className="text-slate-600">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature Highlight */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 bg-emerald-500 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-emerald-200"
        >
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-4">La première application 100% Algérienne</h3>
            <p className="text-emerald-50 text-lg mb-0">
              Disponible en 3 langues (Français, Arabe, Anglais), notre plateforme garantit la traçabilité complète de vos déchets jusqu'aux centres de valorisation partenaires.
            </p>
          </div>
          <div className="flex-shrink-0 flex gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl text-center">
              <Leaf className="h-8 w-8 mx-auto mb-2 text-white" />
              <div className="text-3xl font-bold">10k+</div>
              <div className="text-emerald-100 text-sm">Utilisateurs actifs</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl text-center">
              <Recycle className="h-8 w-8 mx-auto mb-2 text-white" />
              <div className="text-3xl font-bold">50+</div>
              <div className="text-emerald-100 text-sm">Bornes installées</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;