import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import aiAnalysisImage from "@/assets/ai-analysis.jpg";
import fashionStyleImage from "@/assets/fashion-style.jpg";
import personScanImage from "@/assets/person-scan.jpg";
import aiTechImage from "@/assets/ai-tech.jpg";

const serviceData = {
  "physical-analysis": {
    title: "Physical Analysis",
    description: "Advanced AI-powered physical characteristics estimation",
    image: aiAnalysisImage,
    longDescription: "Our Physical Analysis service uses state-of-the-art computer vision algorithms to accurately estimate various physical characteristics from images. This technology leverages deep learning models trained on millions of data points to provide reliable and precise measurements.",
    features: [
      "Height estimation with high accuracy",
      "Age prediction based on facial features",
      "Body type classification",
      "Posture analysis",
      "Physical fitness assessment",
      "Real-time processing"
    ],
    howItWorks: [
      "Upload or capture an image of the person",
      "Our AI analyzes facial features, body proportions, and other visual cues",
      "Advanced algorithms process the data using multiple neural networks",
      "Results are compiled and presented in an easy-to-understand format",
      "Get instant, actionable insights"
    ]
  },
  "style-recognition": {
    title: "Style Recognition",
    description: "Identify clothing brands, designers, and fashion styles",
    image: fashionStyleImage,
    longDescription: "Our Style Recognition service combines fashion expertise with AI technology to identify clothing brands, styles, and trends. Whether you're looking to identify a specific piece or analyze fashion choices, our system provides comprehensive style insights.",
    features: [
      "Brand and designer identification",
      "Style category classification",
      "Color palette analysis",
      "Trend matching",
      "Fashion era detection",
      "Outfit coordination suggestions"
    ],
    howItWorks: [
      "Provide an image containing clothing or fashion items",
      "AI detects and isolates individual clothing pieces",
      "Each item is analyzed against our extensive fashion database",
      "Style attributes, brands, and trends are identified",
      "Receive detailed reports with visual references"
    ]
  },
  "personality-insights": {
    title: "Personality Insights",
    description: "Deep analysis of personality traits and characteristics",
    image: personScanImage,
    longDescription: "Using advanced behavioral AI and visual analysis, our Personality Insights service provides a comprehensive understanding of personality traits. This service analyzes visual cues, expressions, and other subtle indicators to build a detailed personality profile.",
    features: [
      "Core personality trait identification",
      "Emotional intelligence assessment",
      "Communication style analysis",
      "Social behavior patterns",
      "Confidence level evaluation",
      "Professional demeanor assessment"
    ],
    howItWorks: [
      "Submit images or video of the individual",
      "AI analyzes facial expressions, body language, and micro-expressions",
      "Behavioral patterns are identified using psychological models",
      "Data is processed through personality assessment algorithms",
      "Comprehensive personality profile is generated"
    ]
  },
  "career-predictions": {
    title: "Career Predictions",
    description: "AI-powered insights about occupation and future potential",
    image: aiTechImage,
    longDescription: "Our Career Predictions service leverages AI to analyze various factors and provide insights about professional trajectories and potential career paths. This service helps identify strengths, aptitudes, and opportunities for professional development.",
    features: [
      "Career path recommendations",
      "Skill set assessment",
      "Industry fit analysis",
      "Leadership potential evaluation",
      "Professional development suggestions",
      "Growth trajectory predictions"
    ],
    howItWorks: [
      "Upload images and provide context about the individual",
      "AI analyzes professional presentation and demeanor",
      "System compares data against successful career profiles",
      "Aptitude indicators are identified and evaluated",
      "Personalized career insights and recommendations are generated"
    ]
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = serviceId ? serviceData[serviceId as keyof typeof serviceData] : null;

  if (!service) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-32 px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link to="/">
            <Button variant="default">Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${service.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto relative z-10">
          <Link to="/" className="inline-flex items-center text-white mb-6 hover:text-white/80 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            {service.title}
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            {service.description}
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 px-6 bg-background">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <p className="text-lg text-muted-foreground mb-8">
              {service.longDescription}
            </p>
            <Link to="/auth">
              <Button variant="hero" size="lg">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-card">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-background">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">How It Works</h2>
            <div className="space-y-6">
              {service.howItWorks.map((step, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </span>
                      Step {index + 1}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-card">
        <div className="container mx-auto">
          <Card className="bg-white border border-border shadow-card p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Try {service.title}?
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

export default ServiceDetail;
