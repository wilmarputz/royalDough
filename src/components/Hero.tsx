const Hero = () => {
  return (
    <section className="relative min-h-[100vh] w-full overflow-hidden">
      {/* Vídeo de fundo */}
      <video 
        className="absolute inset-0 w-full h-full object-cover z-0" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="/RoyalDoughVid2.mp4" type="video/mp4" />
        Seu navegador não suporta vídeos HTML5.
      </video>
      
      {/* Overlay escuro para melhorar a visibilidade de qualquer conteúdo futuro */}
      <div className="absolute inset-0 z-10" />

    </section>
  );
};

export default Hero;