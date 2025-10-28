import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Sparkles, Shield, Zap, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-24 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">
              <span className="gradient-text">About AI Scanner</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Cutting-edge AI vision technology that unlocks deep insights about people and their world
            </p>
          </div>

          <div className="space-y-8">
            <Card className="bg-white border border-border shadow-card p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center glow flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">Our Technology</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    AI Scanner leverages the latest advances in computer vision and machine learning to provide 
                    comprehensive analysis of images. Our AI models are trained on vast datasets to accurately 
                    estimate physical characteristics, identify fashion styles, and provide personality insights.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-white border border-border shadow-card p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent-glow flex items-center justify-center accent-glow flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">Privacy & Security</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Your privacy is our top priority. All images are processed securely and are not stored 
                    permanently. We use industry-standard encryption to protect your data, and you maintain 
                    full control over your scans at all times.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-white border border-border shadow-card p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">How It Works</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Our AI analysis process is simple yet powerful:
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                    <li>Capture or upload an image using your camera or device</li>
                    <li>Our AI analyzes multiple aspects of the image in real-time</li>
                    <li>Receive detailed insights about physical traits, style, and personality</li>
                    <li>Explore predictions and suggestions based on the analysis</li>
                  </ol>
                </div>
              </div>
            </Card>

            <Card className="bg-white border border-border shadow-card p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-primary-glow flex items-center justify-center accent-glow flex-shrink-0">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We're dedicated to making advanced AI technology accessible to everyone. Whether you're 
                    curious about yourself, conducting research, or just having fun, AI Scanner provides 
                    insights that were previously impossible to obtain. We believe in the power of AI to 
                    help people understand themselves and others better.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
