import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
<<<<<<< HEAD
import { Menu, X, LogOut } from "lucide-react";
=======
import { Menu, X, Sprout, LogOut } from "lucide-react";
>>>>>>> 4a0f992e8a8673029b615cc7359bf5164b0d5661
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "./LanguageSelector";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { t } = useTranslation();

  const navigation = [
    { name: t('nav.home'), path: "/" },
    { name: t('nav.cropDetection'), path: "/crop-detection" },
    { name: t('nav.aiAssistant'), path: "/ai-assistant" },
    { name: t('nav.weather'), path: "/weather" },
    { name: t('nav.myFarm'), path: "/farm-map" },
    { name: t('nav.community'), path: "/community" },
    { name: t('nav.yieldPrediction'), path: "/yield-prediction" },
    { name: t('nav.marketplace'), path: "/marketplace" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-border/50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
<<<<<<< HEAD
              <img 
                src="/FV logo.jpeg" 
                alt="FarmVision Logo" 
                className="h-9 w-9 transition-all group-hover:scale-110 group-hover:rotate-12 relative z-10 drop-shadow-lg rounded" 
              />
=======
              <Sprout className="h-9 w-9 text-primary transition-all group-hover:scale-110 group-hover:rotate-12 relative z-10 drop-shadow-lg" />
>>>>>>> 4a0f992e8a8673029b615cc7359bf5164b0d5661
            </div>
            <span className="font-heading text-2xl font-bold text-gradient-primary group-hover:scale-105 transition-transform">
              FarmVision
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive(item.path) ? "default" : "ghost"}
                  className={isActive(item.path) ? "shadow-glow font-semibold" : "hover:text-primary transition-colors font-medium"}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
            <LanguageSelector />
            {user && (
              <Button variant="ghost" size="icon" onClick={signOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fade-in">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                <Button
                  variant={isActive(item.path) ? "default" : "ghost"}
                  className="w-full justify-start"
                >
                  {item.name}
                </Button>
              </Link>
            ))}
            <div className="px-2 pt-4 border-t">
              <LanguageSelector />
            </div>
            {user && (
              <Button variant="ghost" onClick={signOut} className="w-full justify-start">
                <LogOut className="mr-2 h-4 w-4" />
                {t('auth.signOut')}
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
