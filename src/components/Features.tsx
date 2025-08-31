import { Clock, Truck, Gift, Sparkles, Heart, Utensils, Coffee, Award, Leaf } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { motion } from "framer-motion";
import donutBox from "@/assets/images/imagem5.png";
import donutHero from "@/assets/images/imagem9.png";

const Features = () => {
  const features = [
    {
      icon: <Clock className="w-10 h-10" strokeWidth={1.25} />,
      title: "Frescos Todos os Dias",
      description: "Preparados de manhã, vendidos no mesmo dia",
      color: "text-pink-500",
      bgColor: "bg-white",
      accentColor: "bg-pink-100"
    },
    {
      icon: <Sparkles className="w-10 h-10" strokeWidth={1.25} />,
      title: "150 Sabores Únicos",
      description: "Dos clássicos às criações exclusivas",
      color: "text-yellow-500",
      bgColor: "bg-cream-50",
      accentColor: "bg-yellow-100"
    },
    {
      icon: <Truck className="w-10 h-10" strokeWidth={1.25} />,
      title: "Entrega em 30 min",
      description: "Uber Eats e Glovo em toda Lisboa",
      color: "text-pink-500",
      bgColor: "bg-white",
      accentColor: "bg-pink-100"
    },
    {
      icon: <Gift className="w-10 h-10" strokeWidth={1.25} />,
      title: "Caixas para Partilhar",
      description: "Perfeitas para eventos e presentes",
      color: "text-yellow-500",
      bgColor: "bg-cream-50",
      accentColor: "bg-yellow-100"
    },
    {
      icon: <Leaf className="w-10 h-10" strokeWidth={1.25} />,
      title: "Ingredientes Premium",
      description: "Sem conservantes artificiais",
      color: "text-pink-500",
      bgColor: "bg-white",
      accentColor: "bg-pink-100"
    },
    {
      icon: <Award className="w-10 h-10" strokeWidth={1.25} />,
      title: "Premiados em Lisboa",
      description: "Melhor doughnut artesanal 2024",
      color: "text-yellow-500",
      bgColor: "bg-cream-50",
      accentColor: "bg-yellow-100"
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-yellow-100 relative overflow-hidden">
      {/* Background Pattern - Swiss Style */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/30 via-yellow-100 to-yellow-50 -z-10" />
      
      <div className="container mx-auto px-6 lg:px-12">
        {/* Swiss Style Header - Clean Typography */}
        <div className="max-w-3xl mx-auto md:mx-0 mb-16">
          <FadeIn direction="up" className="space-y-4">
            <h2 className="font-quicksand font-bold text-4xl md:text-5xl lg:text-6xl text-choco-700 leading-tight">
              Por que escolher<br className="hidden md:block" /> Royal Dough?
            </h2>
            
            <p className="font-quicksand text-lg md:text-xl text-choco-500 leading-relaxed max-w-2xl">
              Desde 2020, criamos doughnuts artesanais que combinam tradição e inovação.
              Cada mordida é uma experiência única de sabor e textura.
            </p>

            <motion.div 
              className="mt-8"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <a 
                href="/sobre" 
                className="comic-button font-quicksand inline-flex items-center"
              >
                Conheça nossa história
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>
            </motion.div>
          </FadeIn>
        </div>

        {/* Hero Image - Full Width */}
        <div className="relative mb-20 rounded-3xl overflow-hidden shadow-xl">
          <FadeIn>
            <div className="w-full h-64 md:h-80 lg:h-96 overflow-hidden">
              <img 
                src={donutHero} 
                alt="Royal Dough - Doughnuts artesanais em Lisboa" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <h3 className="text-white font-quicksand font-bold text-3xl md:text-4xl drop-shadow-lg">Artesanais & Deliciosos</h3>
                <p className="text-white/90 font-quicksand mt-2 max-w-md drop-shadow-md">Cada doughnut é uma obra de arte feita à mão com ingredientes selecionados</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Features Grid - Clean Swiss Style 2x3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            // Stagger animation for cards
            const staggerDelay = index * 0.1;
            
            return (
              <motion.div 
                key={index}
                className={`${feature.bgColor} rounded-2xl shadow-sm overflow-hidden transition-all duration-300`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: staggerDelay }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8, 
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
              >
                <div className="p-8 md:p-10 flex flex-col h-full">
                  {/* Icon with subtle background */}
                  <div className={`mb-6 ${feature.accentColor} w-20 h-20 rounded-2xl flex items-center justify-center`}>
                    <motion.div 
                      className={`${feature.color}`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {feature.icon}
                    </motion.div>
                  </div>
                  
                  {/* Title and Description */}
                  <h3 className="font-quicksand font-bold text-2xl text-choco-700 mb-3">
                    {feature.title}
                  </h3>
                  
                  <p className="font-quicksand text-choco-500 text-lg">
                    {feature.description}
                  </p>
                  
                  {/* Subtle Divider */}
                  <div className="mt-auto pt-6">
                    <div className={`h-1 w-12 ${feature.accentColor} rounded-full mt-4`}></div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <motion.div 
            className="inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <a 
              href="/sobre" 
              className="font-quicksand font-medium text-lg text-choco-700 hover:text-pink-500 transition-colors duration-300 flex items-center justify-center"
            >
              <span className="border-b-2 border-pink-500 pb-1">Ver todos os nossos diferenciais</span>
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;