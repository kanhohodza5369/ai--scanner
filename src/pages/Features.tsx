import Navbar from "@/components/Navbar";
import personScan from "@/assets/person-scan.jpg";
import aiTech from "@/assets/ai-tech.jpg";
import aiAnalysis from "@/assets/ai-analysis.jpg";
import fashionStyle from "@/assets/fashion-style.jpg";

const Features = () => {
  const features = [
    {
      image: personScan,
      title: "Advanced Scanning",
      description: "State-of-the-art AI camera technology for precise analysis"
    },
    {
      image: aiTech,
      title: "Deep Learning",
      description: "Neural networks trained on millions of data points"
    },
    {
      image: aiAnalysis,
      title: "Real-time Analysis",
      description: "Get instant results with lightning-fast processing"
    },
    {
      image: fashionStyle,
      title: "Visual Recognition",
      description: "Identify clothing brands, styles, and fashion trends"
    },
    {
      image: aiTech,
      title: "Privacy First",
      description: "Your data is encrypted and never shared"
    },
    {
      image: aiAnalysis,
      title: "Smart Predictions",
      description: "AI-powered insights about personality and future"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5">
      <Navbar />
      
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Powerful Features</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Discover how our AI technology revolutionizes visual analysis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-2xl glass-card border-2 border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 gradient-text">{feature.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{feature.description}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
