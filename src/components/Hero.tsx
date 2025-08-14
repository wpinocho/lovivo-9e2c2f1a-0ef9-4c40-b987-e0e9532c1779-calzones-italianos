export const Hero = () => {
  console.log("Hero component rendered");

  return (
    <section className="bg-gradient-to-r from-red-600 via-white to-green-600 py-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Auténticos Calzones
            <span className="block text-red-600">Italianos</span>
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Descubre el sabor tradicional de Italia con nuestros calzones artesanales, 
            preparados con ingredientes frescos y recetas familiares transmitidas por generaciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transition-colors shadow-lg">
              Ver Menú
            </button>
            <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg">
              Ordenar Ahora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};