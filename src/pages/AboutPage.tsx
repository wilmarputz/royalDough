import Header from "@/components/Header";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { motion } from "framer-motion";

const AboutPage = () => {
  return (
    <>
      <Header />
      <main>
        {/* Hero Banner for About Page */}
        <section className="py-20 bg-gradient-to-b from-pink-500 to-pink-600 text-white">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div 
              className="text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-quicksand font-bold text-5xl lg:text-6xl mb-6">
                Sobre Nós
              </h1>
              <p className="font-quicksand text-xl leading-relaxed">
                Conheça a história da Royal Dough e a nossa paixão por criar os melhores doughnuts artesanais de Lisboa.
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* About Component */}
        <About />
        
        {/* Team Section */}
        <section className="py-20 bg-cream-100">
          <div className="container mx-auto px-6 lg:px-12">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-quicksand font-bold text-4xl lg:text-5xl text-choco-700 mb-6">
                Nossa Equipa
              </h2>
              <p className="font-quicksand text-lg text-choco-500 max-w-2xl mx-auto">
                Conheça as pessoas apaixonadas que trabalham todos os dias para criar os melhores doughnuts de Lisboa
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Maria Silva",
                  role: "Chef Pasteleira",
                  bio: "Especialista em massas e coberturas, Maria traz 15 anos de experiência em pastelaria artesanal."
                },
                {
                  name: "João Santos",
                  role: "Criador de Sabores",
                  bio: "Responsável por desenvolver novos sabores e combinações únicas para os nossos doughnuts."
                },
                {
                  name: "Ana Costa",
                  role: "Gestora de Loja",
                  bio: "Garante que cada cliente tenha uma experiência incrível ao visitar a Royal Dough."
                }
              ].map((member, index) => (
                <motion.div 
                  key={index}
                  className="bg-white rounded-2xl shadow-md overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="h-48 bg-gradient-to-br from-yellow-200 to-pink-200"></div>
                  <div className="p-6">
                    <h3 className="font-quicksand font-bold text-xl text-choco-700 mb-2">{member.name}</h3>
                    <p className="font-quicksand text-pink-500 font-medium mb-4">{member.role}</p>
                    <p className="font-quicksand text-choco-500">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Mission & Vision */}
        <section className="py-20 bg-gradient-to-br from-yellow-100 to-cream-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-md"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-pink-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                  🎯
                </div>
                <h3 className="font-quicksand font-bold text-2xl text-choco-700 mb-4">Nossa Missão</h3>
                <p className="font-quicksand text-choco-500 leading-relaxed">
                  Criar doughnuts artesanais que surpreendam e encantem, usando ingredientes de qualidade e técnicas tradicionais, proporcionando momentos de alegria através dos nossos sabores únicos.
                </p>
              </motion.div>
              
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-md"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-yellow-500 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                  👁️
                </div>
                <h3 className="font-quicksand font-bold text-2xl text-choco-700 mb-4">Nossa Visão</h3>
                <p className="font-quicksand text-choco-500 leading-relaxed">
                  Ser reconhecida como a melhor confeitaria de doughnuts artesanais em Portugal, expandindo nossa presença enquanto mantemos o compromisso com a qualidade e inovação em cada produto.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
