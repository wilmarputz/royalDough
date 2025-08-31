import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import donutsBackground from "@/assets/images/imagem9.png";

const Reviews = () => {
  const reviews = [
    {
      name: "Maria Silva",
      rating: 5,
      date: "há 2 dias",
      platform: "Uber Eats",
      comment: "Os melhores donuts de Lisboa! O de Kinder Bueno é divinal. Entrega super rápida."
    },
    {
      name: "João Costa",
      rating: 5,
      date: "há 1 semana",
      platform: "Glovo",
      comment: "Encomendei uma box de 12 para o aniversário da minha filha. Todos adoraram!"
    },
    {
      name: "Ana Rodrigues",
      rating: 5,
      date: "há 3 dias",
      platform: "Uber Eats",
      comment: "Fresquinhos e deliciosos! A massa é super macia e os recheios generosos."
    },
    {
      name: "Pedro Martins",
      rating: 5,
      date: "há 5 dias",
      platform: "Glovo",
      comment: "Já experimentei vários sabores e todos são incríveis. Recomendo!"
    }
  ];

  return (
    <section className="py-24 relative bg-[#F15A8C]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-10">
        <img 
          src={donutsBackground} 
          alt="" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F15A8C]/95 to-[#F15A8C]/90" />
      </div>
      <div className="container mx-auto px-6 lg:px-12 relative">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="font-quicksand font-bold text-4xl lg:text-5xl text-white mb-6">
              Amados em Lisboa
            </h2>
            <p className="font-quicksand text-lg text-white/90 max-w-2xl mx-auto mb-6">
              Nossos clientes adoram nossos donuts artesanais
            </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>
              <span className="font-quicksand font-bold text-2xl text-white">4.8</span>
            </div>
            <span className="font-quicksand text-lg text-white/90">
              ★ média em apps de delivery
            </span>
          </div>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <FadeIn key={index} delay={index * 150} direction="up">
            <Card 
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-150 border border-border/30 bg-white"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-quicksand font-semibold text-choco-700">{review.name}</p>
                    <p className="text-sm font-quicksand text-choco-500/70">{review.date}</p>
                  </div>
                  <span className="text-xs bg-pink-100 text-pink-600 font-quicksand font-medium px-3 py-1 rounded-full">
                    {review.platform}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex text-yellow-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-quicksand text-choco-500 text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>
            </Card>
            </FadeIn>
          ))}
        </div>

        {/* Stats - Swiss Style Clean */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-4 bg-white rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-all">
            <p className="text-3xl font-poppins font-bold text-pink-600">+10K</p>
            <p className="font-inter text-choco-500 mt-1">Clientes felizes</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-all">
            <p className="text-3xl font-poppins font-bold text-pink-600">+50K</p>
            <p className="font-inter text-choco-500 mt-1">Donuts entregues</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-all">
            <p className="text-3xl font-poppins font-bold text-pink-600">4.8⭐</p>
            <p className="font-inter text-choco-500 mt-1">Rating médio</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-all">
            <p className="text-3xl font-poppins font-bold text-pink-600">30min</p>
            <p className="font-inter text-choco-500 mt-1">Tempo de entrega</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;