import { Link } from "react-router-dom";
import { Camera, MessageSquare, Cloud, Map, Users, ShoppingCart, TrendingUp, Sparkles, Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LanguageSelector } from "@/components/LanguageSelector";
import farmHeroBg from "@/assets/farm-hero-bg.jpg";

const Index = () => {
  const { t } = useTranslation();
  const features = [
    {
      icon: Camera,
      title: t('home.cropDetection'),
      description: t('home.cropDetectionDesc'),
      link: "/crop-detection",
      gradient: "from-primary to-primary-light"
    },
    {
      icon: MessageSquare,
      title: t('home.aiAssistant'),
      description: t('home.aiAssistantDesc'),
      link: "/ai-assistant",
      gradient: "from-accent to-accent-light"
    },
    {
      icon: Cloud,
      title: t('home.weather'),
      description: t('home.weatherDesc'),
      link: "/weather",
      gradient: "from-primary-light to-accent"
    },
    {
      icon: Map,
      title: t('home.farmMap'),
      description: t('home.farmMapDesc'),
      link: "/farm-map",
      gradient: "from-primary to-accent"
    },
    {
      icon: Users,
      title: t('home.community'),
      description: t('home.communityDesc'),
      link: "/community",
      gradient: "from-accent to-primary-light"
    },
    {
      icon: ShoppingCart,
      title: t('home.marketplace'),
      description: t('home.marketplaceDesc'),
      link: "/marketplace",
      gradient: "from-primary-light to-primary"
    }
  ];

  const languageFeature = {
    icon: Languages,
    title: t('home.languageSupport'),
    description: t('home.languageSupportDesc'),
    gradient: "from-accent-dark via-accent to-accent-light"
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[600px] md:min-h-[700px] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src={farmHeroBg} 
            alt="Farm Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center text-white">
            {/* Main Heading */}
            <h1 className="font-heading text-6xl sm:text-7xl md:text-8xl font-bold mb-6">
              FarmVision
            </h1>
            
            {/* Subtitle */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl mb-8 font-medium">
              AI-Powered Smart Farming Assistant
            </h2>
            
            {/* Description */}
            <p className="text-lg sm:text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed">
              Empowering farmers with cutting-edge technology for better crop management, accurate weather forecasts, and intelligent recommendations.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <Link to="/crop-detection">
                <Button 
                  size="lg" 
                  className="bg-[#D2734A] hover:bg-[#B85F3A] text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg"
                >
                  Get Started
                </Button>
              </Link>
              
              <Button 
                size="lg" 
                onClick={() => {
                  i18n.changeLanguage('en');
                  i18n.changeLanguage('en');
                  localStorage.setItem('preferredLanguage', 'en');
                }}
                className="bg-primary hover:bg-primary-dark text-white px-6 py-6 text-base font-medium rounded-lg border-2 border-white/30"
              >
                <span className="mr-2">GB</span> English
              </Button>
              
              <Button 
                size="lg" 
                onClick={() => {
                  i18n.changeLanguage('hi');
                  localStorage.setItem('preferredLanguage', 'hi');
                }}
                className="bg-white hover:bg-white/90 text-foreground px-6 py-6 text-base font-medium rounded-lg border-2 border-border"
              >
                <span className="mr-2">IN</span> हिन्दी
              </Button>
              
              <Button 
                size="lg" 
                onClick={() => {
                  i18n.changeLanguage('te');
                  localStorage.setItem('preferredLanguage', 'te');
                }}
                className="bg-white hover:bg-white/90 text-foreground px-6 py-6 text-base font-medium rounded-lg border-2 border-border"
              >
                <span className="mr-2">IN</span> తెలుగు
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 md:py-16 gradient-soft relative">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-gradient-primary text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-glow">
                Our Features
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold mb-6">
              <span className="text-gradient-primary block">{t('cta.smartFarming')}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t('cta.smartFarmingDesc')}
            </p>
            
            {/* Decorative Line */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-20 h-1 bg-gradient-primary rounded-full" />
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
              <div className="w-20 h-1 bg-gradient-accent rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <Link key={feature.link} to={feature.link}>
                <Card 
                  className="p-10 h-full gradient-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-4 border border-border/50 hover:border-primary/60 animate-fade-in group relative overflow-hidden rounded-3xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Decorative Corner Elements */}
                  <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-primary/10 rounded-tl-3xl group-hover:border-primary/30 transition-colors duration-500" />
                  <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-accent/10 rounded-br-3xl group-hover:border-accent/30 transition-colors duration-500" />
                  
                  {/* Animated Background Glow */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-primary opacity-0 group-hover:opacity-[0.08] rounded-full -mr-24 -mt-24 blur-3xl transition-opacity duration-700" />
                  
                  {/* Icon Container with Badge */}
                  <div className="relative mb-8">
                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl relative z-10`}>
                      <feature.icon className="h-12 w-12 text-white drop-shadow-2xl" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-glow-accent group-hover:scale-125 transition-transform duration-300 z-20">
                      <Sparkles className="h-5 w-5 text-white animate-pulse" />
                    </div>
                  </div>
                  
                  <h3 className="font-heading text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300 relative z-10 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed relative z-10 mb-6 text-base">
                    {feature.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-4 transition-all duration-300 relative z-10">
                    <span>Explore Feature</span>
                    <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </Card>
              </Link>
            ))}
            
            {/* Language Feature Card - Enhanced */}
            <Card 
              className="p-10 h-full gradient-card border border-accent/40 animate-fade-in group relative overflow-hidden shadow-glow-accent hover:-translate-y-4 transition-all duration-500 rounded-3xl"
              style={{ animationDelay: `${features.length * 0.1}s` }}
            >
              {/* Decorative Corners */}
              <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-accent/20 rounded-tl-3xl group-hover:border-accent/50 transition-colors duration-500" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-accent/20 rounded-br-3xl group-hover:border-accent/50 transition-colors duration-500" />
              
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-accent opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500" />
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-accent opacity-10 rounded-full -mr-24 -mt-24 blur-3xl group-hover:scale-150 transition-transform duration-700" />
              
              {/* Icon with Special Badge */}
              <div className="relative mb-8">
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${languageFeature.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-glow-accent relative z-10 animate-pulse-glow`}>
                  <languageFeature.icon className="h-12 w-12 text-white drop-shadow-2xl" />
                </div>
                <div className="absolute -top-3 -right-3 px-3 py-1.5 bg-accent text-white text-xs font-black uppercase rounded-full shadow-xl group-hover:scale-110 transition-transform duration-300 z-20">
                  New
                </div>
              </div>
              
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent-dark relative z-10 leading-tight">
                {languageFeature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6 relative z-10 text-base">
                {languageFeature.description}
              </p>
              
              {/* Language Selector */}
              <div className="relative z-10 mb-6">
                <LanguageSelector />
              </div>
              
              {/* Language Badges */}
              <div className="flex flex-wrap gap-2.5 relative z-10">
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇬🇧 English
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇪🇸 Español
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇮🇳 हिंदी
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇧🇩 বাংলা
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇮🇳 ਪੰਜਾਬੀ
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇮🇳 मराठी
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  🇮🇳 தமிழ்
                </span>
                <span className="text-xs bg-accent/10 text-accent-dark px-4 py-2 rounded-full font-bold border border-accent/30 hover:border-accent/60 hover:scale-105 hover:bg-accent/15 transition-all duration-300 cursor-pointer">
                  +6 more
                </span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-28 md:py-40 bg-gradient-primary text-white relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMyIgY3k9IjMiIHI9IjIiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>
        
        {/* Top Wave Decoration */}
        <div className="absolute top-0 left-0 right-0 transform rotate-180">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-background"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Title */}
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl md:text-5xl font-black mb-6 drop-shadow-2xl">
              In vision to connect with farmers world wide
            </h2>
            <div className="w-32 h-1.5 bg-accent mx-auto rounded-full shadow-glow-accent" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-20">
            <div className="text-center animate-fade-in group cursor-pointer">
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-accent/25 rounded-full blur-3xl animate-pulse" />
                <div className="relative bg-white/15 w-36 h-36 rounded-full flex items-center justify-center mx-auto border-4 border-white/30 group-hover:border-accent group-hover:scale-110 transition-all duration-500 shadow-2xl backdrop-blur-sm">
                  <span className="font-heading text-6xl font-black drop-shadow-2xl">98</span>
                </div>
                <div className="absolute -top-3 -right-3 bg-accent text-primary px-3 py-1.5 rounded-full text-sm font-black shadow-xl">%</div>
              </div>
              <div className="text-white text-2xl font-bold mb-3">{t('cta.detectionAccuracy')}</div>
              <div className="text-white/70 text-base">Industry-leading precision</div>
            </div>
            
            <div className="text-center animate-fade-in group cursor-pointer" style={{ animationDelay: "0.1s" }}>
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-accent/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="relative bg-white/15 w-36 h-36 rounded-full flex items-center justify-center mx-auto border-4 border-white/30 group-hover:border-accent group-hover:scale-110 transition-all duration-500 shadow-2xl backdrop-blur-sm">
                  <span className="font-heading text-6xl font-black drop-shadow-2xl">13</span>
                </div>
                <div className="absolute -top-3 -right-3 bg-accent text-primary p-2.5 rounded-full shadow-xl">
                  <Languages className="h-5 w-5" />
                </div>
              </div>
              <div className="text-white text-2xl font-bold mb-3">{t('cta.languagesSupported')}</div>
              <div className="text-white/70 text-base">Multilingual support</div>
            </div>
            
            <div className="text-center animate-fade-in group cursor-pointer" style={{ animationDelay: "0.2s" }}>
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-accent/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.4s' }} />
                <div className="relative bg-white/15 w-36 h-36 rounded-full flex items-center justify-center mx-auto border-4 border-white/30 group-hover:border-accent group-hover:scale-110 transition-all duration-500 shadow-2xl backdrop-blur-sm">
                  <span className="font-heading text-5xl font-black drop-shadow-2xl">24/7</span>
                </div>
                <div className="absolute -top-3 -right-3 bg-accent text-primary p-2 rounded-full shadow-xl">
                  <MessageSquare className="h-5 w-5" />
                </div>
              </div>
              <div className="text-white text-2xl font-bold mb-3">{t('cta.aiAvailable')}</div>
              <div className="text-white/70 text-base">Always here to help</div>
            </div>
          </div>
        </div>
        
        {/* Bottom Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-background"/>
          </svg>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-40 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-16 md:p-24 gradient-card border border-primary/20 shadow-elegant hover:shadow-glow transition-all duration-700 relative overflow-hidden group rounded-[2.5rem]">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700" />
            <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-accent opacity-[0.08] rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-primary opacity-[0.08] rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
            
            {/* Decorative Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03]">
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
                backgroundSize: '60px 60px'
              }} />
            </div>
            
            <div className="max-w-5xl mx-auto text-center relative z-10">
              {/* Icon with Enhanced Design */}
              <div className="inline-flex items-center justify-center relative mb-12">
                <div className="absolute inset-0 bg-gradient-primary rounded-[2rem] blur-3xl opacity-25 animate-pulse" />
                <div className="relative w-32 h-32 rounded-[2rem] bg-gradient-primary shadow-glow flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                  <TrendingUp className="h-16 w-16 text-white drop-shadow-2xl" />
                </div>
                <div className="absolute -top-4 -right-4 w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-glow-accent">
                  <Sparkles className="h-7 w-7 text-white animate-pulse" />
                </div>
              </div>
              
              <h2 className="font-heading text-5xl md:text-7xl font-black mb-10 leading-tight">
                <span className="text-gradient-primary block mb-3">
                  {t('cta.transformFarming')}
                </span>
                <span className="text-3xl md:text-4xl text-muted-foreground font-semibold">
                  Start Your Journey Today
                </span>
              </h2>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-14 leading-relaxed max-w-4xl mx-auto">
                {t('cta.transformDesc')}
              </p>
              
              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <span className="px-6 py-3 bg-primary/10 text-primary rounded-full text-sm font-bold border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/15 transition-all duration-300">
                  ✓ Free to Start
                </span>
                <span className="px-6 py-3 bg-primary/10 text-primary rounded-full text-sm font-bold border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/15 transition-all duration-300">
                  ✓ No Credit Card
                </span>
                <span className="px-6 py-3 bg-primary/10 text-primary rounded-full text-sm font-bold border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/15 transition-all duration-300">
                  ✓ Instant Access
                </span>
              </div>
              
              {/* CTA Button */}
              <Link to="/crop-detection">
                <Button size="lg" className="shadow-glow hover:shadow-glow-accent transition-all duration-300 hover:scale-105 px-14 py-9 text-xl font-bold group/btn relative overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 flex items-center gap-3">
                    {t('cta.getStarted')}
                    <Sparkles className="h-6 w-6 animate-pulse" />
                  </span>
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
