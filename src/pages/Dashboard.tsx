import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Upload, Loader2, Image as ImageIcon, BarChart3, Settings as SettingsIcon } from "lucide-react";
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
      }
    });

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [navigate, stream]);

  const startCamera = async () => {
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
        
        // Wait for metadata to load before playing
        videoRef.current.onloadedmetadata = () => {
          console.log('Video metadata loaded');
          videoRef.current?.play().then(() => {
            console.log('Video playing');
            setCameraActive(true);
          }).catch(err => {
            console.error('Play error:', err);
            toast({
              title: "Camera display error",
              description: "Unable to display camera feed",
              variant: "destructive",
            });
          });
        };
      } else {
        console.error('Video ref is null');
      }
    } catch (error) {
      console.error('Camera error:', error);
      toast({
        title: "Camera access denied",
        description: "Please allow camera access to use this feature",
        variant: "destructive",
      });
    }
  };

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

            {currentSection === 'gallery' && (
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">Gallery</h2>
                  <p className="text-lg text-white/90">View your scanned images</p>
                </div>
                <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-8">
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <ImageIcon className="w-16 h-16 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No images yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Your scanned images will appear here
                    </p>
                    <Button onClick={() => navigate('/dashboard#scan')}>
                      Start Scanning
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {currentSection === 'analytics' && (
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2 text-white">Analytics</h2>
                  <p className="text-lg text-white/90">View your scanning statistics</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Scans</h3>
                    <p className="text-3xl font-bold">0</p>
                  </Card>
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">This Month</h3>
                    <p className="text-3xl font-bold">0</p>
                  </Card>
                  <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Success Rate</h3>
                    <p className="text-3xl font-bold">0%</p>
                  </Card>
                </div>
                <Card className="bg-white/95 backdrop-blur-sm border border-border shadow-card p-8">
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <BarChart3 className="w-16 h-16 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No analytics data yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Start scanning to see your analytics
                    </p>
                    <Button onClick={() => navigate('/dashboard#scan')}>
                      Start Scanning
                    </Button>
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
                      <h3 className="text-lg font-semibold mb-4">Account Settings</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Email</label>
                          <p className="text-sm">Your email address</p>
                        </div>
                        <Button variant="outline" className="w-full">
                          Change Password
                        </Button>
                      </div>
                    </div>
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-semibold mb-4">Preferences</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Language</label>
                          <p className="text-sm">English</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Timezone</label>
                          <p className="text-sm">UTC</p>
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
