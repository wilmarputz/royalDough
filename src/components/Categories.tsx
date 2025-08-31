import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { motion } from "framer-motion";
import donutKinder from "@/assets/images/imagem2.png";
import donutBox from "@/assets/images/imagem4.png";
import donutBalls from "@/assets/images/imagem3.png";
import donutMix from "@/assets/images/imagem9.png";

const Categories = () => {
  const categories = [
    {
      title: "Royal Doughs",
      description: "Os nossos doughnuts clássicos",
      image: donutMix,
      badge: "Best Seller",
      items: ["Glazed Original", "Chocolate", "Morango", "Baunilha"],
      size: "large", // large card for masonry layout
      position: "left"
    },
    {
      title: "Royal Bombs",
      description: "Recheados com explosões de sabor",
      image: donutKinder,
      badge: "Novidade",
      items: ["Kinder Bueno", "Nutella", "Doce de Leite", "Oreo"],
      size: "small", // small card for masonry layout
      position: "right-top"
    },
    {
      title: "Royal Balls",
      description: "Mini doughnuts com frutas e recheios especiais",
      image: donutBalls,
      badge: "Favorito",
      items: ["Frutas Vermelhas", "Pistácio", "Cookies & Cream", "Caramelo"],
      size: "small", // small card for masonry layout
      position: "left-bottom"
    },
    {
      title: "Royal Boxes",
      description: "Caixas para partilhar e oferecer",
      image: donutBox,
      badge: "Popular",
      items: ["Box 6", "Box 12", "Box 24", "Box Personalizada"],
      size: "medium", // medium card for masonry layout
      position: "right-bottom"
    }
  ];

  return (
    <section id="menu" className="py-24 bg-[#F15A8C] relative overflow-hidden">
      {/* Background Pattern - Swiss Style */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F15A8C] via-[#F15A8C]/90 to-[#F15A8C]/80 -z-10" />
      <div className="container mx-auto px-6 lg:px-12">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="font-quicksand font-bold text-4xl lg:text-5xl text-white mb-6">
              Categorias
            </h2>
            <p className="font-quicksand text-lg text-white/90 max-w-2xl mx-auto">
              Escolha entre as nossas deliciosas opções artesanais
            </p>
          </div>
        </FadeIn>

        <div className="relative mx-auto max-w-6xl">
          {/* Masonry Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              {categories
                .filter(cat => cat.position.includes('left'))
                .map((category, index) => {
                  const isLarge = category.size === 'large';
                  return (
                    <motion.div
                      key={category.title}
                      className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className={`overflow-hidden ${isLarge ? 'h-[500px]' : 'h-[350px]'}`}>
                        <img
                          src={category.image}
                          alt={category.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80"></div>
                        
                        {category.badge && (
                          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-[#F15A8C] text-xs font-poppins font-semibold rounded-full shadow-md">
                            {category.badge}
                          </span>
                        )}
                        
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="font-poppins font-bold text-2xl text-white mb-2">{category.title}</h3>
                          <p className="font-quicksand text-white/90 text-sm">{category.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
            
            {/* Right Column */}
            <div className="space-y-8">
              {categories
                .filter(cat => cat.position.includes('right'))
                .map((category, index) => {
                  const isMedium = category.size === 'medium';
                  return (
                    <motion.div
                      key={category.title}
                      className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className={`overflow-hidden ${isMedium ? 'h-[400px]' : 'h-[300px]'}`}>
                        <img
                          src={category.image}
                          alt={category.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80"></div>
                        
                        {category.badge && (
                          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-[#F15A8C] text-xs font-poppins font-semibold rounded-full shadow-md">
                            {category.badge}
                          </span>
                        )}
                        
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="font-poppins font-bold text-2xl text-white mb-2">{category.title}</h3>
                          <p className="font-quicksand text-white/90 text-sm">{category.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;