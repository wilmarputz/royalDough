import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import deliveryData from "@/data/delivery.json";
import storeImage from "@/assets/images/imagem8.png";

const Location = () => {
  const whatsappUrl = `https://wa.me/${deliveryData.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(deliveryData.whatsapp.message)}`;

  return (
    <section id="contacto" className="py-24 relative bg-[#F15A8C]">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <img 
          src={storeImage} 
          alt="" 
          className="w-full h-full object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F15A8C]/90 via-[#F15A8C]/95 to-[#F15A8C]/90" />
      </div>
      <div className="container mx-auto px-6 lg:px-12">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="font-quicksand font-bold text-4xl lg:text-5xl text-white mb-6">
              Onde estamos
            </h2>
            <p className="font-quicksand text-lg text-white/90 max-w-2xl mx-auto">
              Visite-nos em Lisboa ou peça delivery
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map - Swiss Style Clean */}
          <FadeIn direction="left">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl h-96 lg:h-auto border border-white/30">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.0236831698!2d-9.1505!3d38.7167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDQzJzAwLjEiTiA5wrAwOScwMS44Ilc!5e0!3m2!1sen!2spt!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Royal Dough Location"
            />
            </div>
          </FadeIn>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Address - Swiss Style Card */}
            <FadeIn direction="right" delay={100}>
              <div className="bg-white rounded-xl p-6 shadow-md border border-white/30 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#F15A8C] flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-quicksand font-semibold text-xl text-choco-700 mb-2">Morada</h3>
                  <p className="font-quicksand text-choco-500">
                    Rua das Flores, 123<br />
                    1200-195 Lisboa<br />
                    Portugal
                  </p>
                </div>
              </div>
              </div>
            </FadeIn>

            {/* Opening Hours - Swiss Style Card */}
            <FadeIn direction="right" delay={200}>
              <div className="bg-white rounded-xl p-6 shadow-md border border-white/30 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-yellow-500 flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-quicksand font-semibold text-xl text-choco-700 mb-2">Horário</h3>
                  <div className="space-y-1 font-quicksand text-choco-500">
                    <p>Segunda a Sexta: 08:00 - 22:00</p>
                    <p>Sábado e Domingo: 09:00 - 23:00</p>
                    <p className="text-pink-600 font-semibold mt-3">
                      🚚 Delivery disponível durante todo o horário!
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </FadeIn>

            {/* Contact - Swiss Style Card */}
            <FadeIn direction="right" delay={300}>
              <div className="bg-white rounded-xl p-6 shadow-md border border-white/30 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-green-500 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-quicksand font-semibold text-xl text-choco-700 mb-2">Contacto</h3>
                  <p className="font-quicksand text-choco-500 mb-4">
                    Telefone: {deliveryData.whatsapp.number}
                  </p>
                  <Button 
                    className="w-full sm:w-auto bg-white text-[#F15A8C] hover:bg-white/90 hover:shadow-lg font-quicksand font-semibold"
                    onClick={() => window.open(whatsappUrl, '_blank')}
                  >
                    {deliveryData.whatsapp.icon} {deliveryData.whatsapp.label}
                  </Button>
                </div>
              </div>
              </div>
            </FadeIn>

            {/* Delivery CTA - Swiss Style Highlight */}
            <FadeIn direction="right" delay={400}>
              <div className="bg-white rounded-xl p-8 border border-white/30 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="font-quicksand font-bold text-2xl text-choco-700 mb-4">
                🍩 Prefere receber em casa?
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  className="bg-[#F15A8C] hover:bg-[#F15A8C]/90 hover:shadow-md text-white font-quicksand font-semibold transition-all"
                  onClick={() => window.open(deliveryData.uberEats.url, '_blank')}
                >
                  {deliveryData.uberEats.icon} Uber Eats
                </Button>
                <Button 
                  className="bg-yellow-400 hover:bg-yellow-400/90 hover:shadow-md text-choco-700 font-quicksand font-semibold transition-all"
                  onClick={() => window.open(deliveryData.glovo.url, '_blank')}
                >
                  {deliveryData.glovo.icon} Glovo
                </Button>
              </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;