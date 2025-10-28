import Navbar from "@/components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">About AI Scanner</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Cutting-edge AI vision technology that unlocks deep insights about people and their world
            </p>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-10 rounded-2xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-300">
              <div className="mb-4 inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary font-semibold text-sm">
                Technology
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Technology</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                AI Scanner leverages the latest advances in computer vision and machine learning to provide 
                comprehensive analysis of images. Our AI models are trained on vast datasets to accurately 
                estimate physical characteristics, identify fashion styles, and provide personality insights.
              </p>
            </div>

            <div className="glass-card p-10 rounded-2xl border-2 border-accent/20 hover:border-accent/40 transition-all duration-300">
              <div className="mb-4 inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-accent/20 to-accent/10 text-accent font-semibold text-sm">
                Security
              </div>
              <h2 className="text-3xl font-bold mb-4">Privacy & Security</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Your privacy is our top priority. All images are processed securely and are not stored 
                permanently. We use industry-standard encryption to protect your data, and you maintain 
                full control over your scans at all times.
              </p>
            </div>

            <div className="glass-card p-10 rounded-2xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-300">
              <div className="mb-4 inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/10 text-primary font-semibold text-sm">
                Process
              </div>
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                Our AI analysis process is simple yet powerful:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card/50 p-6 rounded-xl border border-border">
                  <div className="text-primary font-bold text-2xl mb-2">01</div>
                  <p className="text-muted-foreground">Capture or upload an image using your camera or device</p>
                </div>
                <div className="bg-card/50 p-6 rounded-xl border border-border">
                  <div className="text-primary font-bold text-2xl mb-2">02</div>
                  <p className="text-muted-foreground">Our AI analyzes multiple aspects of the image in real-time</p>
                </div>
                <div className="bg-card/50 p-6 rounded-xl border border-border">
                  <div className="text-primary font-bold text-2xl mb-2">03</div>
                  <p className="text-muted-foreground">Receive detailed insights about physical traits, style, and personality</p>
                </div>
                <div className="bg-card/50 p-6 rounded-xl border border-border">
                  <div className="text-primary font-bold text-2xl mb-2">04</div>
                  <p className="text-muted-foreground">Explore predictions and suggestions based on the analysis</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 rounded-2xl border-2 border-accent/20 hover:border-accent/40 transition-all duration-300">
              <div className="mb-4 inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-accent/20 to-primary/10 text-accent font-semibold text-sm">
                Mission
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                We're dedicated to making advanced AI technology accessible to everyone. Whether you're 
                curious about yourself, conducting research, or just having fun, AI Scanner provides 
                insights that were previously impossible to obtain. We believe in the power of AI to 
                help people understand themselves and others better.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
