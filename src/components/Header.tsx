import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FadeIn } from "@/components/ui/fade-in";
import OrderDialog from "@/components/ui/order-dialog";
import logo from "@/assets/images/imagem1.png";
import deliveryData from "@/data/delivery.json";
import "@/styles/hover-underline.css";
import "@/styles/comic-button.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Menu", href: "#menu" },
    { label: "Sobre", href: "#sobre" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFF7F0] backdrop-blur-sm shadow-md">
      <nav className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-32">
          {/* Logo */}
          <FadeIn direction="left">
            <Link to="/" className="flex items-center">
              <img 
                src={logo} 
                alt="Royal Dough - Donuts Artesanais Lisboa" 
                className="h-20 w-auto object-contain"
              />
            </Link>
          </FadeIn>

          {/* Desktop Navigation */}
          <FadeIn direction="right" className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-quicksand font-semibold text-lg text-choco-700 hover:text-[#F15A8C] transition-colors duration-150 hover-underline"
              >
                {item.label}
              </a>
            ))}
            <OrderDialog>
              <button className="comic-button font-quicksand">
                Peça Agora
              </button>
            </OrderDialog>
          </FadeIn>

          {/* Mobile Menu Button */}
          <FadeIn direction="right" className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </FadeIn>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <FadeIn direction="down" className="lg:hidden py-6 space-y-4 bg-[#FFF7F0]/98 rounded-b-2xl">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 font-quicksand font-semibold text-lg text-choco-700 hover:text-[#F15A8C] transition-colors duration-150 hover-underline"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <OrderDialog>
              <button className="comic-button font-quicksand w-full">
                Peça Agora
              </button>
            </OrderDialog>
          </FadeIn>
        )}
      </nav>
    </header>
  );
};

export default Header;