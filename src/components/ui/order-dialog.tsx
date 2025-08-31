import React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Dialog, DialogTrigger, DialogClose, DialogOverlay } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Importar as imagens das logos
import boltLogo from "@/assets/images/boltlogo.png";
import uberLogo from "@/assets/images/uberlogo.png";
import glovoLogo from "@/assets/images/glovologo.png";

// Componente DialogContent personalizado sem o botão X automático
const CustomDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));

CustomDialogContent.displayName = "CustomDialogContent";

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
    logo: boltLogo,
    color: "#34D186",
    url: "https://food.bolt.eu/pt-PT/386-lisbon/p/53462-royal-dough",
    hoverBorder: "hover:border-[#34D186]",
    ariaLabel: "Pedir pelo Bolt Food"
  },
  {
    name: "Uber Eats",
    logo: uberLogo,
    color: "#111111",
    url: "https://www.ubereats.com/pt-en/store/royal-dough/",
    hoverBorder: "hover:border-[#111111]",
    ariaLabel: "Pedir pelo Uber Eats"
  },
  {
    name: "Glovo",
    logo: glovoLogo,
    color: "#FFD600",
    url: "https://glovoapp.com/pt/en/lisbon/royal-dough/",
    hoverBorder: "hover:border-[#FFD600]",
    ariaLabel: "Pedir pelo Glovo"
  },
];

const OrderDialog = ({ children }: OrderDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <CustomDialogContent 
        className="p-0 border-none shadow-none max-w-[720px] w-[92vw] mx-auto backdrop-blur-md bg-black/50"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-platform-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-b from-[#FFD1E1] via-[#FFE3EF] to-[#FFF7F0] rounded-[28px] border border-[#F8C6D6]/80 shadow-[0_20px_60px_rgba(0,0,0,0.15)] p-8 md:p-12 relative"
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
            <p className="font-quicksand text-sm md:text-base text-[#6B6B6B] mt-2 mb-2">
              Peça os seus doughnuts favoritos onde preferir
            </p>
          </div>
          
          {/* Platforms Grid */}
          <motion.div 
            className="mt-8 md:mt-10 grid gap-10 md:gap-14 grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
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
                  "group block transition p-2",
                  "min-w-[200px] min-h-[140px] flex items-center justify-center",
                  "outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6FA7]",
                  "focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFE3EF]"
                )}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <img
                  src={platform.logo}
                  alt={`Logo ${platform.name}`}
                  className="w-auto h-auto max-h-[130px] max-w-[200px] object-contain transition-all duration-300 transform group-hover:scale-110 rounded-lg shadow-sm group-hover:shadow-md"
                  loading="lazy"
                />
              </motion.a>
            ))}
          </motion.div>
          
          {/* Support Text */}
          <div className="mt-8 text-center">
            <p className="text-xs md:text-sm text-[#6B6B6B] italic font-medium mb-2">
              Entrega rápida em Lisboa com qualidade garantida
            </p>
            <a 
              href="tel:+351961517765" 
              className="inline-flex items-center justify-center mt-2 text-sm md:text-base text-[#FF6FA7] hover:text-[#FF4A8D] font-medium transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              + 351 961 517 765
            </a>
          </div>
        </motion.div>
      </CustomDialogContent>
    </Dialog>
  );
};

export default OrderDialog;
