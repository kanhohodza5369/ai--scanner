import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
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
            <Card className="bg-white border border-border shadow-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 flex flex-col min-h-[400px]">
              <img 
                src={aiAnalysisImage}
                alt="Physical Analysis"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">Physical Analysis</h3>
                <p className="text-muted-foreground flex-grow mb-4">
                  Accurate estimation of height, age, and physical characteristics
                </p>
                <Link to="/service/physical-analysis" className="mt-auto">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
            </Card>

            <Card className="bg-white border border-border shadow-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 flex flex-col min-h-[400px]">
              <img 
                src={fashionStyleImage}
                alt="Style Recognition"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">Style Recognition</h3>
                <p className="text-muted-foreground flex-grow mb-4">
                  Identify clothing brands, designers, and fashion styles
                </p>
                <Link to="/service/style-recognition" className="mt-auto">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
            </Card>

            <Card className="bg-white border border-border shadow-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 flex flex-col min-h-[400px]">
              <img 
                src={personScanImage}
                alt="Personality Insights"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">Personality Insights</h3>
                <p className="text-muted-foreground flex-grow mb-4">
                  Deep analysis of personality traits and characteristics
                </p>
                <Link to="/service/personality-insights" className="mt-auto">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
            </Card>

            <Card className="bg-white border border-border shadow-card overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 flex flex-col min-h-[400px]">
              <img 
                src={aiTechImage}
                alt="Career Predictions"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">Career Predictions</h3>
                <p className="text-muted-foreground flex-grow mb-4">
                  AI-powered insights about occupation and future potential
                </p>
                <Link to="/service/career-predictions" className="mt-auto">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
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

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold gradient-text mb-4">AI Scanner</h3>
              <p className="text-muted-foreground">
                Advanced AI vision technology for comprehensive analysis and insights.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/features" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link to="/auth" className="hover:text-primary transition-colors">Get Started</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/service/physical-analysis" className="hover:text-primary transition-colors">Physical Analysis</Link></li>
                <li><Link to="/service/style-recognition" className="hover:text-primary transition-colors">Style Recognition</Link></li>
                <li><Link to="/service/personality-insights" className="hover:text-primary transition-colors">Personality Insights</Link></li>
                <li><Link to="/service/career-predictions" className="hover:text-primary transition-colors">Career Predictions</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} AI Scanner. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
