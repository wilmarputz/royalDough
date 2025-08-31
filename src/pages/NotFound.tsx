import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <>
      <Header />
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="text-8xl">🍩</div>
          <h1 className="text-6xl font-heading font-bold text-gradient-pink">404</h1>
          <p className="text-xl text-muted-foreground">
            Oops! Esta página foi comida...
          </p>
          <Link to="/">
            <Button className="btn-hero">
              Voltar ao Início
            </Button>
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
