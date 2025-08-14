import { Plus } from "lucide-react";
import { CalzoneItem, useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

interface CalzoneCardProps {
  calzone: CalzoneItem;
}

export const CalzoneCard = ({ calzone }: CalzoneCardProps) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    console.log("Adding calzone to cart:", calzone.name);
    addToCart(calzone);
    toast({
      title: "¡Agregado al carrito!",
      description: `${calzone.name} ha sido agregado a tu carrito.`,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100">
      <div className="p-6">
        <div className="text-center mb-4">
          <div className="text-6xl mb-2">{calzone.image}</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{calzone.name}</h3>
          <p className="text-gray-600 text-sm mb-4">{calzone.description}</p>
        </div>
        
        <div className="mb-4">
          <h4 className="font-semibold text-gray-700 mb-2">Ingredientes:</h4>
          <div className="flex flex-wrap gap-1">
            {calzone.ingredients.map((ingredient, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-red-600">
            ${calzone.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </div>
  );
};