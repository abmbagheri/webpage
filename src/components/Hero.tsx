import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-brain-imaging.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
      </div>
      
      {/* Animated Neural Network Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-gradient-neural animate-pulse"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Intelligent Medical Imaging (IMAGINE) Research Lab
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
IMAGINE develops advanced medical imaging and analysis techniques, focusing on enhancing MRI with artificial intelligence. Their main area of work is brain and body imaging, especially fetal brain MRI, which is challenging due to unpredictable fetal and maternal movements. They create tools for analyzing brain development before and shortly after birth to better understand early brain structure, function, and neurodevelopment, particularly in cases affected by congenital or perinatal conditions.          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="medical" size="lg" className="text-lg px-8 py-6">
              Explore Our Research
            </Button>
            <Button variant="neural" size="lg" className="text-lg px-8 py-6">
              View AI Tools
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary mb-2"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2"></div>
              <div className="text-sm text-muted-foreground"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;