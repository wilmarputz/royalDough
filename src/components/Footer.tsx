import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import logo from "@/assets/images/logo.png";
import deliveryData from "@/data/delivery.json";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-choco-700 text-white relative overflow-hidden">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-choco-800/50 to-transparent opacity-50" />
      <div className="container mx-auto px-6 lg:px-12 py-16 relative">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <FadeIn direction="up" delay={100} className="space-y-4">
            <img 
              src={logo} 
              alt="Royal Dough" 
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="font-quicksand text-sm text-white/80 leading-relaxed">
              Os melhores donuts artesanais de Lisboa, 
              feitos com amor e entregues na sua porta.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://instagram.com/royaldoughlisboa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-pink-500 transition-all duration-150"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com/royaldoughlisboa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-pink-500 transition-all duration-150"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="mailto:info@royaldough.pt"
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-pink-500 transition-all duration-150"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn direction="up" delay={200} className="space-y-4">
            <h3 className="font-quicksand font-semibold text-lg text-white">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#menu" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#sabores" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Sabores do Mês
                </a>
              </li>
              <li>
                <a href="#sobre" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#contacto" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </FadeIn>

          {/* Delivery */}
          <FadeIn direction="up" delay={300} className="space-y-4">
            <h3 className="font-quicksand font-semibold text-lg text-white">Peça Agora</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href={deliveryData.uberEats.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors inline-flex items-center gap-1"
                >
                  {deliveryData.uberEats.icon} Uber Eats
                </a>
              </li>
              <li>
                <a 
                  href={deliveryData.glovo.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors inline-flex items-center gap-1"
                >
                  {deliveryData.glovo.icon} Glovo
                </a>
              </li>
              <li>
                <a 
                  href={`https://wa.me/${deliveryData.whatsapp.number.replace(/\D/g, '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors inline-flex items-center gap-1"
                >
                  {deliveryData.whatsapp.icon} WhatsApp
                </a>
              </li>
            </ul>
          </FadeIn>

          {/* Contact */}
          <FadeIn direction="up" delay={400} className="space-y-4">
            <h3 className="font-quicksand font-semibold text-lg text-white">Contacto</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/franchise" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Seja um Franchisado
                </Link>
              </li>
              <li>
                <Link to="/ingredientes" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Nossos Ingredientes
                </Link>
              </li>
              <li>
                <Link to="/faq" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Perguntas Frequentes
                </Link>
              </li>
              <li>
                <a href="/privacy" className="font-quicksand text-sm text-white/70 hover:text-pink-400 transition-colors">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </FadeIn>
        </div>

        {/* Bottom Bar - Swiss Style Clean */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-quicksand text-sm text-white/60">
              {currentYear} Royal Dough. Todos os direitos reservados.
            </p>
            <p className="font-quicksand text-sm text-white/60">
              Feito com em Lisboa
            </p>
            <address className="not-italic space-y-2">
              <p className="font-quicksand text-sm text-white/70">Rua das Flores, 123</p>
              <p className="font-quicksand text-sm text-white/70">1200-195 Lisboa</p>
              <p className="font-quicksand text-sm text-white/70">{deliveryData.whatsapp.number}</p>
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;