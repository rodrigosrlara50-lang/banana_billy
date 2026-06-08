import { motion } from 'framer-motion';
import { Plane, MessageCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-brand-blue overflow-hidden flex flex-col items-center justify-center text-center px-4">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-brand-yellow rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 flex flex-col items-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-md">
          Banana Billy
        </h1>
        <p className="text-xl md:text-2xl text-brand-yellow font-medium mb-8">
          Frutaria e Café com sabor de decolagem! ✈️
        </p>

        <motion.a
          href="https://wa.me/5511999999999"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
        >
          <MessageCircle size={24} />
          Peça agora pelo WhatsApp
        </motion.a>
      </motion.div>

      {/* Airplane Animation */}
      <motion.div 
        className="absolute bottom-20 left-10 text-white opacity-80"
        initial={{ x: '-10vw', y: '10vh' }}
        animate={{ x: '110vw', y: '-40vh' }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "linear"
        }}
      >
        <Plane size={64} className="animate-fly" />
      </motion.div>
    </section>
  );
}
