import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import donutFruit from "@/assets/images/imagem6.png";
import deliveryData from "@/data/delivery.json";

const MonthlyFlavor = () => {
  return (
    <section id="sabores" className="py-24 relative overflow-hidden bg-yellow-100">
      {/* Background Pattern - Swiss Style */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/50 via-yellow-100 to-yellow-50 -z-10" />
      
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <FadeIn direction="left" className="relative order-2 lg:order-1">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <img 
                src={donutFruit} 
                alt="Sabor do Mês - Donut com recheio de frutas" 
                className="w-full h-full object-contain"
              />
            </div>
          </FadeIn>

          {/* Content - Swiss Style Typography */}
          <FadeIn direction="right" className="space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-pink-600 text-white font-quicksand font-semibold text-sm px-4 py-2 rounded-full shadow-md">
              Novidade do mês: Berry Explosion Deluxe
            </div>
            
            <h2 className="font-quicksand font-bold text-4xl lg:text-5xl text-choco-700">
              Sabores do Mês
            </h2>
            
            <p className="font-quicksand text-lg text-choco-500 leading-relaxed">
              Experimente nosso novo donut recheado com creme de frutas vermelhas e cobertura de chocolate belga. Uma explosão de sabores que vai te surpreender!
            </p>
            
            <ul className="space-y-3">
              <li className="flex items-center gap-2 font-quicksand text-choco-600">
                <span className="h-2 w-2 rounded-full bg-pink-600"></span>
                Recheio cremoso de frutas vermelhas
              </li>
              <li className="flex items-center gap-2 font-quicksand text-choco-600">
                <span className="h-2 w-2 rounded-full bg-pink-600"></span>
                Cobertura de chocolate belga premium
              </li>
              <li className="flex items-center gap-2 font-quicksand text-choco-600">
                <span className="h-2 w-2 rounded-full bg-pink-600"></span>
                Finalizado com frutas frescas
              </li>
            </ul>

            {/* Price and CTA */}
            <div className="flex items-center gap-6">
              <div>
                <p className="text-3xl font-quicksand font-bold text-pink-600">€4,90</p>
                <p className="text-sm font-quicksand text-choco-500">por unidade</p>
              </div>
              <Button 
                className="bg-pink-600 hover:bg-yellow-400 text-white font-quicksand font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.open(deliveryData.uberEats.url, '_blank')}
              >
                Peça Agora
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default MonthlyFlavor;