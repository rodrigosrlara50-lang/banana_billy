import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaneTakeoff, Plane, PlaneLanding, Dog, X, ShoppingBag } from 'lucide-react';

const products = [
  {
    id: 1,
    title: 'Espresso Billy',
    description: 'Café encorpado para começar o dia com força total.',
    price: 'R$ 7,50',
    type: 'decolar',
    img: 'https://images.unsplash.com/photo-1510061556391-764f51e06fa6?auto=format&fit=crop&q=80&w=800',
    color: 'bg-orange-100',
    tagColor: 'text-orange-600 bg-orange-200'
  },
  {
    id: 2,
    title: 'Cappuccino Tropical',
    description: 'Café com espuma cremosa e um toque especial da casa.',
    price: 'R$ 12,00',
    type: 'decolar',
    img: 'https://images.unsplash.com/photo-1534685038561-3957eb075079?auto=format&fit=crop&q=80&w=800',
    color: 'bg-yellow-100',
    tagColor: 'text-yellow-700 bg-yellow-200'
  },
  {
    id: 3,
    title: 'Smoothie Voo Livre',
    description: 'Combinação refrescante de frutas frescas com base nutritiva.',
    price: 'R$ 16,50',
    type: 'decolar',
    img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&q=80&w=800',
    color: 'bg-pink-100',
    tagColor: 'text-pink-700 bg-pink-200'
  },
  {
    id: 4,
    title: 'Destino: Billy Prime',
    description: 'Wrap de carne selecionada, molho secreto e mix de folhas.',
    price: 'R$ 26,00',
    type: 'manter',
    img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800',
    color: 'bg-red-50',
    tagColor: 'text-red-700 bg-red-200'
  },
  {
    id: 5,
    title: 'Destino: Billy Chicken',
    description: 'Frango grelhado no ponto, toque de mel e especiarias.',
    price: 'R$ 24,00',
    type: 'manter',
    img: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=800',
    color: 'bg-amber-100',
    tagColor: 'text-amber-800 bg-amber-200'
  },
  {
    id: 6,
    title: 'Destino: Billy Veggie',
    description: 'Mix de vegetais frescos, queijo branco e sementes crocantes.',
    price: 'R$ 22,00',
    type: 'manter',
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    color: 'bg-lime-100',
    tagColor: 'text-lime-700 bg-lime-200'
  },
  {
    id: 7,
    title: 'Bowl Liberdade',
    description: 'Monte a sua viagem: base, proteína, vegetais e toppings.',
    price: 'R$ 32,00',
    type: 'manter',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    color: 'bg-green-100',
    tagColor: 'text-green-700 bg-green-200'
  },
  {
    id: 8,
    title: 'Salada Tropical',
    description: 'Mix de folhas com frutas da estação e molho cítrico revigorante.',
    price: 'R$ 28,00',
    type: 'manter',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    color: 'bg-teal-100',
    tagColor: 'text-teal-700 bg-teal-200'
  },
  {
    id: 9,
    title: 'Açaí na Tigela',
    description: 'O sabor da natureza acompanhado de frutas frescas e granola.',
    price: 'R$ 20,00',
    type: 'pousar',
    img: 'https://images.unsplash.com/photo-1590137525389-948ff2f5d721?auto=format&fit=crop&q=80&w=800',
    color: 'bg-purple-100',
    tagColor: 'text-purple-700 bg-purple-200'
  },
  {
    id: 10,
    title: 'Frutas do Billy',
    description: 'Mix de frutas coloridas picadas com mel ou iogurte.',
    price: 'R$ 14,00',
    type: 'pousar',
    img: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&q=80&w=800',
    color: 'bg-rose-100',
    tagColor: 'text-rose-700 bg-rose-200'
  },
  {
    id: 11,
    title: 'Petiscos Aumigos',
    description: 'Snacks saudáveis e seguros, preparados especialmente para o seu pet.',
    price: 'R$ 10,00',
    type: 'aumigos',
    img: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800',
    color: 'bg-stone-100',
    tagColor: 'text-stone-700 bg-stone-200'
  }
];

export default function MenuStations() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.type === activeFilter);

  return (
    <section className="relative py-20 bg-gradient-to-br from-brand-blue via-[#0d6efd] to-brand-yellow overflow-hidden">
      {/* Decorações do Painel */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-md">
            Painel de Partidas
          </h2>
          <p className="text-brand-light/90 text-lg md:text-xl font-medium">
            Escolha o combustível perfeito para o seu plano de voo
          </p>
        </div>

        {/* Filtros de Energia */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-12">
          <button 
            onClick={() => setActiveFilter('all')}
            className={`px-6 py-3 rounded-full font-bold transition-all shadow-md ${activeFilter === 'all' ? 'bg-white text-brand-blue scale-105' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            Todos os Voos
          </button>
          <button 
            onClick={() => setActiveFilter('decolar')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-md ${activeFilter === 'decolar' ? 'bg-brand-orange text-white scale-105' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            <PlaneTakeoff size={20} /> Para Decolar
          </button>
          <button 
            onClick={() => setActiveFilter('manter')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-md ${activeFilter === 'manter' ? 'bg-brand-green text-white scale-105' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            <Plane size={20} /> Manter Altitude
          </button>
          <button 
            onClick={() => setActiveFilter('pousar')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-md ${activeFilter === 'pousar' ? 'bg-brand-yellow text-brand-dark scale-105' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            <PlaneLanding size={20} /> Para Pousar
          </button>
          <button 
            onClick={() => setActiveFilter('aumigos')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all shadow-md ${activeFilter === 'aumigos' ? 'bg-white text-brand-orange scale-105' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            <Dog size={20} /> Menu Pet
          </button>
        </div>

        {/* Esteira de Bagagem (Carrossel Horizontal) */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar p-2">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                onClick={() => setSelectedItem(product)}
                className={`flex-none w-72 md:w-80 h-96 rounded-3xl cursor-pointer snap-center shadow-xl hover:shadow-2xl transition-shadow ${product.color} relative overflow-hidden group`}
              >
                <img 
                  src={product.img} 
                  alt={product.title} 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="p-6 bg-white/90 backdrop-blur-sm h-full rounded-t-[2rem] -mt-6 relative z-10 border-t border-white flex flex-col">
                  <span className={`inline-block w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${product.tagColor}`}>
                    {product.type === 'decolar' ? 'Decolar' : product.type === 'manter' ? 'Manter' : product.type === 'pousar' ? 'Pousar' : 'Aumigos'}
                  </span>
                  <h3 className="text-xl font-bold text-brand-dark mb-1 leading-tight">{product.title}</h3>
                  <p className="text-2xl font-black text-brand-orange mt-auto">{product.price}</p>
                </div>
                {/* Indicador visual de Clique */}
                <div className="absolute inset-0 border-4 border-transparent group-hover:border-white/50 rounded-3xl transition-colors pointer-events-none z-20"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Expansivo (AnimatePresence) */}
      <AnimatePresence>
        {selectedItem && (
          <>
            {/* Overlay Escuro */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-brand-dark/80 backdrop-blur-sm z-40"
            />
            
            {/* Card Expandido Centralizado */}
            <motion.div
              layoutId={`card-${selectedItem.id}`}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[600px] bg-white rounded-3xl overflow-hidden z-50 shadow-2xl flex flex-col max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black transition-colors z-10"
              >
                <X size={24} />
              </button>

              <div className="h-64 md:h-80 w-full relative">
                <img 
                  src={selectedItem.img} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${selectedItem.tagColor}`}>
                    Estação: {selectedItem.type}
                  </span>
                  <h3 className="text-3xl font-bold text-white drop-shadow-md">{selectedItem.title}</h3>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1 overflow-y-auto">
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {selectedItem.description}
                </p>
                
                <div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-4xl font-black text-brand-dark">{selectedItem.price}</p>
                  <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 transform">
                    <ShoppingBag size={20} />
                    Pôr na Bagagem
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
}
