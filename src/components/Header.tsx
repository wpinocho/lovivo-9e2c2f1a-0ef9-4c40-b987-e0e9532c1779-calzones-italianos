import { ShoppingCart, Pizza } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export const Header = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  console.log("Header rendered with total items:", totalItems);

  return (
    <header className="bg-gradient-to-r from-red-600 to-green-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Pizza className="h-8 w-8" />
            <h1 className="text-2xl font-bold">Calzones Bella Italia</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#menu" className="hover:text-yellow-300 transition-colors">Menú</a>
            <a href="#about" className="hover:text-yellow-300 transition-colors">Nosotros</a>
            <a href="#contact" className="hover:text-yellow-300 transition-colors">Contacto</a>
          </nav>

          <div className="relative">
            <button className="flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-full hover:bg-opacity-30 transition-all">
              <ShoppingCart className="h-5 w-5" />
              <span className="font-semibold">Carrito</span>
              {totalItems > 0 && (
                <span className="bg-yellow-400 text-red-800 rounded-full px-2 py-1 text-xs font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};