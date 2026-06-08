import { motion } from 'framer-motion';
import { Dog } from 'lucide-react';

export default function AumigosSection() {
  return (
    <section className="py-20 bg-brand-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <div className="flex items-center gap-3 mb-4">
            <Dog size={40} className="text-brand-orange" />
            <h2 className="text-4xl font-bold text-brand-dark">Espaço Aumigos</h2>
          </div>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Nós amamos os pets tanto quanto você! Na Banana Billy, seu melhor amigo é muito bem-vindo. 
            Temos uma área especial com água fresca e petiscos naturais no nosso <span className="font-bold text-brand-orange">Menu Pet</span>.
          </p>
          <ul className="space-y-3 text-gray-700 font-medium">
            <li className="flex items-center gap-2">🐾 Petiscos saudáveis 100% naturais</li>
            <li className="flex items-center gap-2">💧 Água fresca à vontade</li>
            <li className="flex items-center gap-2">🦴 Espaço confortável para relaxar</li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 w-full relative"
        >
          <div className="aspect-square bg-brand-yellow rounded-[3rem] p-4 rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800" 
              alt="Cachorro feliz na Banana Billy" 
              className="w-full h-full object-cover rounded-[2.5rem] shadow-lg"
            />
          </div>
          {/* Badge flutuante */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-full shadow-xl animate-float hidden md:block">
            <span className="text-4xl">🐶</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
