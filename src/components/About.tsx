import donutBox from "@/assets/images/imagem5.png";
import { FadeIn } from "@/components/ui/fade-in";

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-yellow-100 relative overflow-hidden">
      {/* Background Pattern - Swiss Style */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/50 via-yellow-100 to-yellow-50 -z-10" />
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content - Swiss Style Typography */}
          <FadeIn direction="right" className="space-y-6">
            <h2 className="font-quicksand font-bold text-4xl lg:text-5xl text-choco-700">
              A nossa história
            </h2>
            
            <p className="font-quicksand text-lg text-choco-500 leading-relaxed">
              Na Royal Dough, cada donut é feito com carinho e ingredientes de qualidade. 
              Da massa macia aos recheios generosos, criamos sabores para surpreender — 
              quer em casa, quer na nossa loja.
            </p>
            
            <p className="font-quicksand text-lg text-choco-500 leading-relaxed">
              Começámos em 2020 com um sonho: trazer os melhores donuts artesanais 
              para Lisboa. Hoje, com mais de 150 sabores únicos, somos a referência 
              em donuts gourmet na cidade.
            </p>

            {/* Values - Swiss Style Clean Grid */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              <FadeIn delay={100} direction="up">
                <div className="p-4 bg-white rounded-xl border border-border/20 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-pink rounded-xl flex items-center justify-center text-white text-xl mb-3">
                    👨‍🍳
                  </div>
                  <h3 className="font-quicksand font-semibold text-lg text-choco-700">Artesanal</h3>
                  <p className="text-sm font-quicksand text-choco-500/80 mt-1">
                    Feitos à mão todos os dias
                  </p>
                </div>
              </FadeIn>
              
              <FadeIn delay={200} direction="up">
                <div className="p-4 bg-white rounded-xl border border-border/20 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-yellow rounded-xl flex items-center justify-center text-white text-xl mb-3">
                    🌟
                  </div>
                  <p className="font-quicksand font-semibold text-choco-700">Qualidade</p>
                  <p className="text-sm font-quicksand text-choco-500/80">Ingredientes premium</p>
                </div>
              </FadeIn>
              
              <FadeIn delay={300} direction="up">
                <div className="p-4 bg-white rounded-xl border border-border/20 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-pistachio rounded-xl flex items-center justify-center text-white text-xl mb-3">
                    💚
                  </div>
                  <h3 className="font-quicksand font-semibold text-lg text-choco-700">Sustentável</h3>
                  <p className="text-sm font-quicksand text-choco-500/80 mt-1">
                    Embalagens eco-friendly
                  </p>
                </div>
              </FadeIn>
              
              <FadeIn delay={400} direction="up">
                <div className="p-4 bg-white rounded-xl border border-border/20 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-choco rounded-xl flex items-center justify-center text-white text-xl mb-3">
                    🎨
                  </div>
                  <p className="font-quicksand font-semibold text-choco-700">Criatividade</p>
                  <p className="text-sm font-quicksand text-choco-500/80">+150 sabores únicos</p>
                </div>
              </FadeIn>
            </div>
          </FadeIn>

          {/* Image */}
          <div className="relative">
            <FadeIn direction="left">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <img 
                  src={donutBox} 
                  alt="Royal Dough - Donuts artesanais em Lisboa" 
                  className="w-full h-full object-contain"
                />
              </div>
            </FadeIn>
            {/* Subtle Glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-pistachio-500/10 to-pink-500/10 rounded-2xl blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;