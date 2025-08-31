import { useEffect, useRef, useState } from 'react';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  threshold?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const FadeIn = ({ 
  children, 
  delay = 0, 
  className = '', 
  threshold = 0.1,
  direction = 'up'
}: FadeInProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Quando o elemento se torna visível
        if (entry.isIntersecting) {
          // Adiciona um pequeno delay se especificado
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          // Desconecta o observer após o elemento se tornar visível
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      {
        threshold, // Porcentagem do elemento que precisa estar visível
        rootMargin: '0px' // Margem ao redor do viewport
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [delay, threshold]);

  // Configurações de direção para o efeito de entrada
  const getDirectionStyles = () => {
    switch (direction) {
      case 'up':
        return 'translate-y-10';
      case 'down':
        return '-translate-y-10';
      case 'left':
        return 'translate-x-10';
      case 'right':
        return '-translate-x-10';
      case 'none':
        return '';
      default:
        return 'translate-y-10';
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 transform-none' 
          : `opacity-0 ${getDirectionStyles()}`
      } ${className}`}
    >
      {children}
    </div>
  );
};
