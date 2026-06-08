import { MapPin, Clock, Camera, Users } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h3 className="text-2xl font-bold text-brand-yellow mb-4">Banana Billy</h3>
          <p className="text-gray-300">
            A sua frutaria e café favorita com o design mais vibrante de Itu-SP. 
            Venha voar com a gente!
          </p>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
            <MapPin size={20} className="text-brand-green" />
            Onde Estamos
          </h4>
          <p className="text-gray-300">
            Rua das Frutas Tropicais, 123<br />
            Centro, Itu - SP<br />
            CEP: 13300-000
          </p>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Clock size={20} className="text-brand-orange" />
            Horário de Voo
          </h4>
          <p className="text-gray-300 mb-4">
            Segunda a Sexta: 08h às 19h<br />
            Sábados e Feriados: 08h às 14h
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange transition-colors" title="Instagram">
              <Camera size={20} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-blue transition-colors" title="Facebook">
              <Users size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 text-center border-t border-white/10 pt-8 text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Banana Billy Frutaria e Café. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
