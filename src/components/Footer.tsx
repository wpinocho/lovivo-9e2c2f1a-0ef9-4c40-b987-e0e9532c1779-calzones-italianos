import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Footer = () => {
  console.log("Footer component rendered");

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-red-400">Calzones Bella Italia</h3>
            <p className="text-gray-300 mb-4">
              Auténticos sabores italianos en cada bocado. 
              Tradición familiar desde 1952.
            </p>
            <div className="flex space-x-4">
              <span className="text-2xl">🇮🇹</span>
              <span className="text-gray-300">Hecho con amore</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">Via Roma 123, Ciudad</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">info@bellaitalia.com</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Horarios</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">Lun - Jue: 11:00 - 22:00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">Vie - Sáb: 11:00 - 23:00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-red-400" />
                <span className="text-gray-300">Domingo: 12:00 - 21:00</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Calzones Bella Italia. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
};