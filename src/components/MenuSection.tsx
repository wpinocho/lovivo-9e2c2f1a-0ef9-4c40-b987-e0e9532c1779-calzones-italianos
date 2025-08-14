import { CalzoneCard } from "./CalzoneCard";
import { CalzoneItem } from "@/contexts/CartContext";

const calzones: CalzoneItem[] = [
  {
    id: 1,
    name: "Calzone Margherita",
    description: "Clásico calzone con mozzarella fresca, tomate San Marzano y albahaca",
    price: 12.99,
    image: "🍕",
    ingredients: ["Mozzarella", "Tomate", "Albahaca", "Aceite de oliva"]
  },
  {
    id: 2,
    name: "Calzone Quattro Formaggi",
    description: "Deliciosa mezcla de cuatro quesos: mozzarella, gorgonzola, parmesano y ricotta",
    price: 15.99,
    image: "🧀",
    ingredients: ["Mozzarella", "Gorgonzola", "Parmesano", "Ricotta"]
  },
  {
    id: 3,
    name: "Calzone Prosciutto",
    description: "Jamón prosciutto di Parma, mozzarella y rúcula fresca",
    price: 17.99,
    image: "🥓",
    ingredients: ["Prosciutto", "Mozzarella", "Rúcula", "Tomate cherry"]
  },
  {
    id: 4,
    name: "Calzone Vegetariano",
    description: "Verduras asadas, mozzarella, pimientos, calabacín y berenjena",
    price: 14.99,
    image: "🥬",
    ingredients: ["Pimientos", "Calabacín", "Berenjena", "Mozzarella", "Cebolla"]
  },
  {
    id: 5,
    name: "Calzone Pepperoni",
    description: "Pepperoni picante, mozzarella y salsa de tomate especiada",
    price: 16.99,
    image: "🌶️",
    ingredients: ["Pepperoni", "Mozzarella", "Salsa picante", "Orégano"]
  },
  {
    id: 6,
    name: "Calzone Funghi",
    description: "Champiñones porcini, trufa, mozzarella y hierbas aromáticas",
    price: 18.99,
    image: "🍄",
    ingredients: ["Champiñones porcini", "Trufa", "Mozzarella", "Tomillo"]
  }
];

export const MenuSection = () => {
  console.log("MenuSection rendered with", calzones.length, "calzones");

  return (
    <section id="menu" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Calzones</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cada calzone es preparado al momento con masa fresca y horneado en nuestro horno de leña tradicional
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {calzones.map((calzone) => (
            <CalzoneCard key={calzone.id} calzone={calzone} />
          ))}
        </div>
      </div>
    </section>
  );
};