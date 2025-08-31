import React from "react";
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OrderDialogProps {
  children: React.ReactNode;
}

interface DeliveryPlatform {
  name: string;
  logo: string;
  color: string;
  url: string;
  hoverBorder: string;
  ariaLabel: string;
}

const platforms: DeliveryPlatform[] = [
  {
    name: "Bolt Food",
    logo: "/bolt-logo.svg",
    color: "#34D186",
    url: "https://food.bolt.eu/pt-pt/",
    hoverBorder: "hover:border-[#34D186]",
    ariaLabel: "Pedir pelo Bolt Food"
  },
  {
    name: "Uber Eats",
    logo: "/uber-eats-logo.svg",
    color: "#111111",
    url: "https://www.ubereats.com/pt",
    hoverBorder: "hover:border-[#111111]",
    ariaLabel: "Pedir pelo Uber Eats"
  },
  {
    name: "Glovo",
    logo: "/glovo-logo.svg",
    color: "#FFD600",
    url: "https://glovoapp.com/pt/pt/",
    hoverBorder: "hover:border-[#FFD600]",
    ariaLabel: "Pedir pelo Glovo"
  },
];

const OrderDialog = ({ children }: OrderDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent 
        className="p-0 border-none shadow-none max-w-[720px] w-[92vw] mx-auto backdrop-blur-md bg-black/50"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-platform-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-b from-[#FFD1E1] via-[#FFE3EF] to-[#FFF7F0] rounded-[28px] border border-[#F8C6D6]/80 shadow-[0_20px_60px_rgba(0,0,0,0.15)] p-8 md:p-10 relative"
        >
          {/* Close Button */}
          <DialogClose asChild>
            <button className="absolute right-6 top-6 h-11 w-11 flex items-center justify-center text-[#6B6B6B] hover:text-[#FF6FA7] transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 rounded-full">
              <X size={24} strokeWidth={1.5} aria-label="Fechar" />
            </button>
          </DialogClose>

          {/* Dialog Header */}
          <div className="text-center">
            <h2 id="order-platform-title" className="text-center font-bold tracking-wide text-2xl md:text-3xl text-[#3A2B2A]">
              ESCOLHA A SUA PLATAFORMA
            </h2>
            <p className="font-quicksand text-sm text-[#6B6B6B] mt-2 truncate">
              Peça os seus doughnuts favoritos onde preferir
            </p>
          </div>
          
          {/* Platforms Grid */}
          <motion.div 
            className="mt-6 md:mt-8 grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.06,
                  delayChildren: 0.06
                }
              }
            }}
            initial="hidden"
            animate="show"
          >
            {platforms.map((platform) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform.ariaLabel}
                className={cn(
                  "group block rounded-2xl bg-white shadow-md hover:shadow-lg",
                  "px-6 py-7 md:px-7 md:py-8 transition",
                  "min-w-[180px] min-h-[160px] flex flex-col items-center justify-center",
                  "border border-transparent hover:border-2",
                  "outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FA7]",
                  "focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                  platform.hoverBorder
                )}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className="w-[56px] h-[56px] mb-4 flex items-center justify-center"
                  style={{ color: platform.color }}
                >
                  <img
                    src={platform.logo}
                    alt={`Logo ${platform.name}`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <span className="font-bold tracking-wide text-[#2D2D2D] mt-4 text-sm md:text-base text-center uppercase">
                  {platform.name}
                </span>
              </motion.a>
            ))}
          </motion.div>
          
          {/* Support Text */}
          <div className="text-center">
            <p className="text-center text-xs text-[#7A6F6E]/90 mt-4">
              Entrega rápida em Lisboa com qualidade garantida
            </p>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDialog;
