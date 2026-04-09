import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, BarChart3, Lightbulb, Target, Rocket } from "lucide-react";

const features = [
  { icon: BarChart3, title: "Smart Dashboard", desc: "Monitor simulated real-time soil, weather & water data", path: "/sustainability/dashboard" },
  { icon: Lightbulb, title: "AI Insights", desc: "Rule-based recommendations for irrigation, heat & disease", path: "/sustainability/insights" },
  { icon: Target, title: "Sustainability Score", desc: "Track your farm's eco-efficiency out of 100", path: "/sustainability/score" },
  { icon: Rocket, title: "Future Scope", desc: "Explore upcoming IoT & AI integration possibilities", path: "/sustainability/future" },
];

const SustainabilityLanding = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5" />
        <div className="relative z-10 container mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <Leaf className="h-5 w-5" />
            <span className="text-sm font-medium">Smart Sustainable Farming</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-foreground">
            Resource Optimization System
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Simulate smart resource management with AI-powered insights. Monitor soil, water & weather conditions to optimize your farm's sustainability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/sustainability/dashboard">
              <Button size="lg" className="shadow-glow">Open Dashboard</Button>
            </Link>
            <Link to="/sustainability/score">
              <Button size="lg" variant="outline">View Score</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <Link key={f.path} to={f.path}>
              <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer group">
                <CardHeader>
                  <f.icon className="h-10 w-10 text-primary mb-2 group-hover:scale-110 transition-transform" />
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SustainabilityLanding;
