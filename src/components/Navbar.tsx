import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Home, Info, LogOut, Sparkles, DollarSign, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface NavbarProps {
  isAuthenticated?: boolean;
}

const Navbar = ({ isAuthenticated = false }: NavbarProps) => {
  const location = useLocation();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Signed out successfully",
      });
    } catch (error) {
      toast({
        title: "Error signing out",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold gradient-text">AI Scanner</span>
          </Link>

          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" className={location.pathname === '/dashboard' ? 'text-primary' : ''}>
                    <Home className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="ghost" className={location.pathname === '/about' ? 'text-primary' : ''}>
                    <Info className="w-4 h-4 mr-2" />
                    About
                  </Button>
                </Link>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/features">
                  <Button variant="ghost" className={location.pathname === '/features' ? 'text-primary' : ''}>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Features
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button variant="ghost" className={location.pathname === '/pricing' ? 'text-primary' : ''}>
                    <DollarSign className="w-4 h-4 mr-2" />
                    Pricing
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="ghost" className={location.pathname === '/about' ? 'text-primary' : ''}>
                    About
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="ghost" className={location.pathname === '/contact' ? 'text-primary' : ''}>
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button variant="default" size="lg">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
