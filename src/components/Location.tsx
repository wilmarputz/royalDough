import { MapPin, Clock, Phone, ExternalLink, Navigation } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import deliveryData from "@/data/delivery.json";
import storeImage from "@/assets/images/imagem8.png";
import "@/styles/comic-button.css";
import { cn } from "@/lib/utils";
import OrderDialog from "@/components/ui/order-dialog";

const Card = ({ icon, title, children, accentColor = "#FF6FA7" }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 flex gap-3 items-start hover:shadow-lg transition-all duration-300 group border border-white/50">
      <div 
        className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:transform group-hover:-translate-y-1 transition-transform duration-300"
        style={{ color: accentColor }}
      >
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-quicksand font-semibold text-base md:text-lg text-[#3A2B2A] mb-1">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
};

const Location = () => {
  const whatsappUrl = `https://wa.me/${deliveryData.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(deliveryData.whatsapp.message)}`;
  const googleMapsUrl = "https://maps.google.com/?q=R.+Alexandre+Herculano+7B,+1150-005+Lisboa";
  const googleMapsDirectionsUrl = "https://www.google.com/maps/dir/?api=1&destination=R.+Alexandre+Herculano+7B,+1150-005+Lisboa";
  
  // Verificar se o horário atual está dentro do horário de funcionamento
  const isOpenNow = () => {
    const now = new Date();
    const hour = now.getHours();
    
    // Todos os dias: 12pm até 23pm
    return hour >= 12 && hour < 23;
  };

  return (
    <section id="contacto" className="py-16 md:py-24 relative bg-[#F15A8C]">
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
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-quicksand font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4 md:mb-6">
              Onde estamos
            </h2>
            <p className="font-quicksand text-lg text-white/90 max-w-2xl mx-auto">
              Visite-nos em Lisboa ou peça delivery
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-col gap-8">
          {/* Map - Full Width with 16:9 ratio */}
          <FadeIn direction="up" className="w-full">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border border-white/30" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3113.7167!2d-9.1505!3d38.7167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19338051787e5f%3A0x1bf95086a2b7d112!2sR.%20Alexandre%20Herculano%207B%2C%201150-005%20Lisboa!5e0!3m2!1spt-PT!2spt!4v1693518789012!5m2!1spt-PT!2spt"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                title="Royal Dough Location"
              />
            </div>
            
            {/* Map CTAs */}
            <div className="flex flex-col gap-3 mt-4">
              <a 
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-button flex items-center justify-center gap-2 w-full"
              >
                <Navigation size={18} /> Traçar rota
              </a>
              <a 
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-button flex items-center justify-center gap-2 w-full"
              >
                <ExternalLink size={18} /> Abrir no Google Maps
              </a>
            </div>
          </FadeIn>

          {/* Contact Info Cards - 1 column on mobile, 2 on larger screens */}
          <div className="w-full">
            <div className="grid grid-cols-1 gap-6">
              {/* Address Card */}
              <FadeIn direction="right" delay={100}>
                <Card 
                  icon={<MapPin className="w-8 h-8" />} 
                  title="Morada"
                >
                  <p className="font-quicksand text-[#6B6B6B]">
                    <a 
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#FF6FA7] transition-colors"
                    >
                      R. Alexandre Herculano 7B<br />
                      1150-005 Lisboa
                    </a>
                  </p>
                </Card>
              </FadeIn>

              {/* Opening Hours Card */}
              <FadeIn direction="right" delay={150}>
                <Card 
                  icon={<Clock className="w-8 h-8" />} 
                  title="Horário"
                >
                  <div className="space-y-1 font-quicksand text-[#6B6B6B]">
                    <p>Todos os dias: 12:00–23:00</p>
                    {isOpenNow() && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                        Aberto agora
                      </span>
                    )}
                  </div>
                </Card>
              </FadeIn>

              {/* Contact Card */}
              <FadeIn direction="right" delay={200}>
                <Card 
                  icon={<Phone className="w-8 h-8" />} 
                  title="Contactos"
                >
                  <p className="font-quicksand text-[#6B6B6B]">
                    <a 
                      href="tel:+351961517765" 
                      className="hover:text-[#FF6FA7] transition-colors"
                    >
                      + 351 961 517 765
                    </a>
                  </p>
                </Card>
              </FadeIn>

              {/* Delivery Card */}
              <FadeIn direction="right" delay={250}>
                <Card 
                  icon={<img src="/donut-icon.svg" alt="Donut" className="w-8 h-8" />} 
                  title="Prefere receber em casa?"
                >
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    <OrderDialog>
                      <button className="comic-button text-sm w-full">
                        Peça Agora
                      </button>
                    </OrderDialog>
                  </div>
                </Card>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;