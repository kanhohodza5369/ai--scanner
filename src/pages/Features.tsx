import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Scan, Brain, Sparkles, Eye, Shield, Zap } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Scan className="w-8 h-8 text-primary" />,
      title: "Advanced Scanning",
      description: "State-of-the-art AI camera technology for precise analysis"
    },
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Deep Learning",
      description: "Neural networks trained on millions of data points"
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: "Real-time Analysis",
      description: "Get instant results with lightning-fast processing"
    },
    {
      icon: <Eye className="w-8 h-8 text-primary" />,
      title: "Visual Recognition",
      description: "Identify clothing brands, styles, and fashion trends"
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Privacy First",
      description: "Your data is encrypted and never shared"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Smart Predictions",
      description: "AI-powered insights about personality and future"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">
              <span className="gradient-text">Powerful Features</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover how our AI technology revolutionizes visual analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card border border-border shadow-card p-8 hover:shadow-lg transition-all duration-300">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
