import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Upload, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import authBg from "@/assets/auth-bg-clean.jpg";

interface Analysis {
  height: string;
  age: string;
  nationality: string;
  clothing: {
    designer: string;
    style: string;
  };
  occupation: string;
  personality: string;
  predictions: string;
}

const Dashboard = () => {
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [language, setLanguage] = useState("english");
  const [timezone, setTimezone] = useState("UTC");
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const currentSection = location.hash.replace('#', '') || 'scan';

  useEffect(() => {
    // Check authentication
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUserEmail(session.user.email || "");
      }
    });

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [navigate, stream]);

  const startCamera = () => {
    setCameraActive(true);
  };

  useEffect(() => {
    if (cameraActive && videoRef.current && !stream) {
      const initCamera = async () => {
        try {
          console.log('Requesting camera access...');
          const mediaStream = await navigator.mediaDevices.getUserMedia({
            video: { 
              facingMode: "user",
              width: { ideal: 1280 },
              height: { ideal: 720 }
            },
          });
          console.log('Camera access granted, stream:', mediaStream);
          setStream(mediaStream);
          
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
            console.log('Video source set');
            
            videoRef.current.onloadedmetadata = () => {
              console.log('Video metadata loaded');
              videoRef.current?.play().then(() => {
                console.log('Video playing');
              }).catch(err => {
                console.error('Play error:', err);
                toast({
                  title: "Camera display error",
                  description: "Unable to display camera feed",
                  variant: "destructive",
                });
              });
            };
          }
        } catch (error) {
          console.error('Camera error:', error);
          setCameraActive(false);
          toast({
            title: "Camera access denied",
            description: "Please allow camera access to use this feature",
            variant: "destructive",
          });
        }
      };
      
      initCamera();
    }
  }, [cameraActive, stream, toast]);

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setCameraActive(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageData = canvas.toDataURL("image/jpeg");
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!capturedImage) return;

    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-image', {
        body: { imageBase64: capturedImage }
      });

      if (error) throw error;

      if (data.error) {
        throw new Error(data.error);
      }

      setAnalysis(data.analysis);
      toast({
        title: "Analysis complete!",
        description: "Check out the results below",
      });
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const resetScan = () => {
    setCapturedImage(null);
    setAnalysis(null);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        
        <div 
          className="flex-1 min-h-screen"
          style={{
            backgroundImage: `url(${authBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        >
          <header className="h-14 flex items-center border-b border-white/20 bg-white/10 backdrop-blur-sm sticky top-0 z-10">
            <SidebarTrigger className="ml-4" />
            <h1 className="ml-4 text-lg font-semibold text-white capitalize">
              {currentSection === 'scan' ? 'Scan Image' : currentSection}
            </h1>
          </header>

          <div className="container mx-auto px-4 py-8">
            {currentSection === 'scan' && (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">
                    AI Scanner
                  </h2>
                  <p className="text-lg text-white/90">
                    Capture or upload an image to begin analysis
                  </p>
                </div>

                <div className="max-w-3xl mx-auto">
                  {!capturedImage ? (
                    <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                      <div className="space-y-4">
                        {cameraActive ? (
                          <div className="space-y-4">
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              muted
                              className="w-full rounded-lg"
                            />
                            <div className="flex gap-4">
                              <Button
                                variant="default"
                                size="lg"
                                onClick={captureImage}
                                className="flex-1"
                              >
                                <Camera className="w-5 h-5 mr-2" />
                                Capture
                              </Button>
                              <Button
                                variant="outline"
                                size="lg"
                                onClick={stopCamera}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Button
                              variant="default"
                              size="lg"
                              onClick={startCamera}
                              className="h-24 text-lg"
                            >
                              <Camera className="w-6 h-6 mr-2" />
                              Use Camera
                            </Button>
                            
                            <label>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileUpload}
                                className="hidden"
                              />
                              <Button
                                variant="outline"
                                size="lg"
                                className="h-24 text-lg w-full"
                                asChild
                              >
                                <span>
                                  <Upload className="w-6 h-6 mr-2" />
                                  Upload Image
                                </span>
                              </Button>
                            </label>
                          </div>
                        )}
                      </div>
                    </Card>
                  ) : (
                    <div className="space-y-4">
                      <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-4">
                        <img
                          src={capturedImage}
                          alt="Captured"
                          className="w-full rounded-lg mb-4 max-h-96 object-contain"
                        />
                        
                        <div className="flex gap-4">
                          <Button
                            variant="default"
                            size="lg"
                            onClick={analyzeImage}
                            disabled={analyzing}
                            className="flex-1"
                          >
                            {analyzing ? (
                              <>
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                Analyzing...
                              </>
                            ) : (
                              "Analyze Image"
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            size="lg"
                            onClick={resetScan}
                          >
                            New Scan
                          </Button>
                        </div>
                      </Card>

                      {analysis && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-4">
                            <h3 className="text-lg font-semibold mb-3 text-primary">Physical Details</h3>
                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">Height:</span>
                                <p className="font-medium">{analysis.height}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Age:</span>
                                <p className="font-medium">{analysis.age}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Nationality:</span>
                                <p className="font-medium">{analysis.nationality}</p>
                              </div>
                            </div>
                          </Card>

                          <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-4">
                            <h3 className="text-lg font-semibold mb-3 text-primary">Style Analysis</h3>
                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">Designer/Brand:</span>
                                <p className="font-medium">{analysis.clothing.designer}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Style:</span>
                                <p className="font-medium">{analysis.clothing.style}</p>
                              </div>
                            </div>
                          </Card>

                          <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-4">
                            <h3 className="text-lg font-semibold mb-3 text-primary">Personality & Career</h3>
                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">Occupation:</span>
                                <p className="font-medium">{analysis.occupation}</p>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Personality:</span>
                                <p className="font-medium">{analysis.personality}</p>
                              </div>
                            </div>
                          </Card>

                          <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-4">
                            <h3 className="text-lg font-semibold mb-3 text-primary">Future Predictions</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {analysis.predictions}
                            </p>
                          </Card>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}

            {currentSection === 'career' && (
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">Career Advice</h2>
                  <p className="text-lg text-white/90">AI-powered career insights based on your scans</p>
                </div>
                <div className="space-y-6">
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-xl font-bold mb-4 text-primary">Professional Development</h3>
                    <p className="text-muted-foreground mb-4">
                      Get personalized career recommendations based on your style, personality traits, and professional presence analyzed from your scans.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg">
                        <h4 className="font-semibold mb-2">Industry Match</h4>
                        <p className="text-sm text-muted-foreground">Discover careers that align with your analyzed profile</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg">
                        <h4 className="font-semibold mb-2">Growth Path</h4>
                        <p className="text-sm text-muted-foreground">Personalized recommendations for career advancement</p>
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-xl font-bold mb-4 text-primary">Interview Ready</h3>
                    <p className="text-muted-foreground mb-4">
                      Optimize your professional image with AI insights on how you present yourself in different contexts.
                    </p>
                    <Button className="w-full" onClick={() => navigate('/dashboard#scan')}>
                      Scan for Career Analysis
                    </Button>
                  </Card>
                </div>
              </div>
            )}

            {currentSection === 'fashion' && (
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">Fashion Advice</h2>
                  <p className="text-lg text-white/90">Personalized style recommendations powered by AI</p>
                </div>
                <div className="space-y-6">
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-xl font-bold mb-4 text-primary">Style Analysis</h3>
                    <p className="text-muted-foreground mb-4">
                      Discover your unique fashion profile and get AI-powered suggestions to enhance your personal style.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg">
                        <h4 className="font-semibold mb-2">Color Palette</h4>
                        <p className="text-sm text-muted-foreground">Find colors that complement you best</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg">
                        <h4 className="font-semibold mb-2">Style Match</h4>
                        <p className="text-sm text-muted-foreground">Get outfit recommendations for your body type</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg">
                        <h4 className="font-semibold mb-2">Trend Insights</h4>
                        <p className="text-sm text-muted-foreground">Stay current with personalized trend analysis</p>
                      </div>
                    </div>
                  </Card>
                  
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-xl font-bold mb-4 text-primary">Brand Recommendations</h3>
                    <p className="text-muted-foreground mb-4">
                      Get personalized designer and brand suggestions that match your style preferences and analyzed fashion sense.
                    </p>
                    <Button className="w-full" onClick={() => navigate('/dashboard#scan')}>
                      Scan for Fashion Analysis
                    </Button>
                  </Card>
                </div>
              </div>
            )}

            {currentSection === 'analytics' && (
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">Analytics Dashboard</h2>
                  <p className="text-lg text-white/90">Monitor your scanning performance</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Scans</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">0</p>
                    <p className="text-xs text-muted-foreground mt-2">All time activity</p>
                  </Card>
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">This Month</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">0</p>
                    <p className="text-xs text-muted-foreground mt-2">Monthly progress</p>
                  </Card>
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Success Rate</h3>
                    <p className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">0%</p>
                    <p className="text-xs text-muted-foreground mt-2">Analysis accuracy</p>
                  </Card>
                </div>
                <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Scan Activity Chart</h3>
                  <div className="h-64 flex items-center justify-center bg-gradient-to-br from-muted/20 to-muted/5 rounded-lg">
                    <div className="text-center">
                      <div className="text-4xl font-light text-muted-foreground mb-2">📊</div>
                      <p className="text-muted-foreground">Start scanning to see activity trends</p>
                      <Button onClick={() => navigate('/dashboard#scan')} className="mt-4" variant="outline">
                        Begin Scanning
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {currentSection === 'settings' && (
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">Settings</h2>
                  <p className="text-lg text-white/90">Manage your account preferences</p>
                </div>
                <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-6 pb-2 border-b">Account Settings</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                          <Input 
                            id="email" 
                            type="email" 
                            value={userEmail} 
                            disabled 
                            className="bg-muted"
                          />
                          <p className="text-xs text-muted-foreground">Your registered email address</p>
                        </div>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="w-full">
                              Change Password
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Change Password</DialogTitle>
                              <DialogDescription>
                                Enter your new password below
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <Input id="new-password" type="password" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm Password</Label>
                                <Input id="confirm-password" type="password" />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button onClick={() => {
                                toast({
                                  title: "Password updated",
                                  description: "Your password has been changed successfully",
                                });
                              }}>Update Password</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                    
                    <div className="border-t pt-6">
                      <h3 className="text-xl font-bold mb-6 pb-2 border-b">Preferences</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="language" className="text-sm font-medium">Language</Label>
                          <Select value={language} onValueChange={setLanguage}>
                            <SelectTrigger id="language">
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="english">English</SelectItem>
                              <SelectItem value="spanish">Spanish</SelectItem>
                              <SelectItem value="french">French</SelectItem>
                              <SelectItem value="german">German</SelectItem>
                              <SelectItem value="chinese">Chinese</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="timezone" className="text-sm font-medium">Timezone</Label>
                          <Select value={timezone} onValueChange={setTimezone}>
                            <SelectTrigger id="timezone">
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC">UTC (GMT+0)</SelectItem>
                              <SelectItem value="EST">Eastern (GMT-5)</SelectItem>
                              <SelectItem value="PST">Pacific (GMT-8)</SelectItem>
                              <SelectItem value="CET">Central Europe (GMT+1)</SelectItem>
                              <SelectItem value="JST">Japan (GMT+9)</SelectItem>
                              <SelectItem value="AEST">Australia East (GMT+10)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
