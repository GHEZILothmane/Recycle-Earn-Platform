import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const News = () => {
  const articles = [
    {
      title: "Succès de la campagne de nettoyage des plages à Oran",
      date: "15 Mai 2026",
      category: "Événement",
      image: "https://images.unsplash.com/photo-1618477461853-cf6ed80fbfc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Plus de 500 bénévoles se sont réunis à la plage des Andalouses, récoltant près de 2 tonnes de plastique."
    },
    {
      title: "Partenariat historique avec les universités algériennes",
      date: "28 Avril 2026",
      category: "Partenariat",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Installation de 100 nouvelles bornes intelligentes dans les campus de l'USTHB et de l'Université d'Alger."
    },
    {
      title: "Convertissez vos points en Flexy : Nouvelle fonctionnalité",
      date: "10 Avril 2026",
      category: "Mise à jour",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      excerpt: "Désormais, vos points de recyclage peuvent être directement convertis en crédit Ooredoo, Djezzy ou Mobilis."
    }
  ];

  return (
    <section id="news" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Actualités & Impact</h2>
            <p className="text-lg text-slate-600 max-w-2xl">
              Découvrez les dernières nouvelles de notre communauté et notre impact sur l'environnement en Algérie.
            </p>
          </motion.div>
          <button className="hidden sm:flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
            Voir tout <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-600">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{article.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-slate-600 text-sm line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
                <button className="text-emerald-500 font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Lire la suite <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
        
        <button className="sm:hidden mt-8 w-full flex items-center justify-center gap-2 text-emerald-600 font-semibold border-2 border-emerald-100 hover:bg-emerald-50 py-3 rounded-xl transition-colors">
          Voir toutes les actualités <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};

export default News;