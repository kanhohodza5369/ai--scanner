import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Scan } from "lucide-react";
import heroImage from "@/assets/hero-bg-clean.jpg";
import aiAnalysisImage from "@/assets/ai-analysis.jpg";
import fashionStyleImage from "@/assets/fashion-style.jpg";
import personScanImage from "@/assets/person-scan.jpg";
import aiTechImage from "@/assets/ai-tech.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in text-white">
              <span className="text-white">AI-Powered</span>
              <br />
              Vision Analysis
            </h1>
            
            <p className="text-xl text-white/90 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Unlock deep insights about people and their world. Get instant analysis of height, age, 
              style, personality, and future predictions—all through advanced AI vision technology.
            </p>
            
            <div className="flex gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Link to="/auth">
                <Button variant="hero" size="lg" className="text-lg">
                  <Scan className="w-5 h-5 mr-2" />
                  Start Scanning
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="glass" size="lg" className="text-lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Powerful Features</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need for comprehensive visual analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white border border-border shadow-card p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div 
                className="w-full h-40 rounded-lg mb-4 bg-cover bg-center"
                style={{ backgroundImage: `url(${aiAnalysisImage})` }}
              />
              <h3 className="text-xl font-semibold mb-2">Physical Analysis</h3>
              <p className="text-muted-foreground">
                Accurate estimation of height, age, and physical characteristics
              </p>
            </Card>

            <Card className="bg-white border border-border shadow-card p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div 
                className="w-full h-40 rounded-lg mb-4 bg-cover bg-center"
                style={{ backgroundImage: `url(${fashionStyleImage})` }}
              />
              <h3 className="text-xl font-semibold mb-2">Style Recognition</h3>
              <p className="text-muted-foreground">
                Identify clothing brands, designers, and fashion styles
              </p>
            </Card>

            <Card className="bg-white border border-border shadow-card p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div 
                className="w-full h-40 rounded-lg mb-4 bg-cover bg-center"
                style={{ backgroundImage: `url(${personScanImage})` }}
              />
              <h3 className="text-xl font-semibold mb-2">Personality Insights</h3>
              <p className="text-muted-foreground">
                Deep analysis of personality traits and characteristics
              </p>
            </Card>

            <Card className="bg-white border border-border shadow-card p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div 
                className="w-full h-40 rounded-lg mb-4 bg-cover bg-center"
                style={{ backgroundImage: `url(${aiTechImage})` }}
              />
              <h3 className="text-xl font-semibold mb-2">Career Predictions</h3>
              <p className="text-muted-foreground">
                AI-powered insights about occupation and future potential
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <Card className="bg-white border border-border shadow-card p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to See What AI Sees?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users discovering insights with our AI vision platform
            </p>
            <Link to="/auth">
              <Button variant="hero" size="lg" className="text-lg">
                Get Started Now
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
