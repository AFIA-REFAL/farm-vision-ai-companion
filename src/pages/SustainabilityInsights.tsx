import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSimulatedData, type UserInputs } from "@/hooks/useSimulatedData";
import { Droplets, Thermometer, Bug, Sun, CloudRain, Leaf } from "lucide-react";

interface InsightCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: string;
  severity: "high" | "medium" | "low";
}

const SustainabilityInsights = () => {
  const [inputs] = useState<UserInputs>({
    cropType: "rice",
    soilType: "loamy",
    farmSize: "5",
    weatherCondition: "sunny",
  });

  const { data } = useSimulatedData(inputs);

  const insights: InsightCard[] = [];

  if (data.soilMoisture < 40) {
    insights.push({
      icon: <Droplets className="h-6 w-6 text-blue-500" />,
      title: "Irrigation Recommended",
      description: `Soil moisture is at ${data.soilMoisture}%, which is below the optimal range. Crops may experience water stress.`,
      action: "Schedule irrigation within the next 2 hours for best results.",
      severity: "high",
    });
  }

  if (data.temperature > 35) {
    insights.push({
      icon: <Thermometer className="h-6 w-6 text-red-500" />,
      title: "Heat Stress Warning",
      description: `Temperature is ${data.temperature}°C. Prolonged heat can damage crop yield and quality.`,
      action: "Consider shade nets or increased irrigation to cool the soil.",
      severity: "high",
    });
  }

  if (data.humidity > 80) {
    insights.push({
      icon: <Bug className="h-6 w-6 text-yellow-600" />,
      title: "Disease Risk Alert",
      description: `Humidity is at ${data.humidity}%. High moisture environments promote fungal growth.`,
      action: "Apply preventive fungicide and improve air circulation around crops.",
      severity: "medium",
    });
  }

  if (data.soilMoisture >= 40 && data.soilMoisture <= 70) {
    insights.push({
      icon: <Leaf className="h-6 w-6 text-primary" />,
      title: "Optimal Soil Conditions",
      description: `Soil moisture is at ${data.soilMoisture}% — within the ideal range for most crops.`,
      action: "Maintain current watering schedule.",
      severity: "low",
    });
  }

  if (data.temperature >= 20 && data.temperature <= 32) {
    insights.push({
      icon: <Sun className="h-6 w-6 text-yellow-500" />,
      title: "Good Growing Temperature",
      description: `Temperature is ${data.temperature}°C, ideal for active crop growth.`,
      action: "No action needed — conditions are favorable.",
      severity: "low",
    });
  }

  insights.push({
    icon: <CloudRain className="h-6 w-6 text-cyan-500" />,
    title: "Rain Forecast Insight",
    description: "Based on current weather patterns, light rain may be expected in the next 24–48 hours.",
    action: "Consider postponing outdoor fertilizer application.",
    severity: "medium",
  });

  const severityColor = (s: string) => {
    if (s === "high") return "bg-destructive text-destructive-foreground";
    if (s === "medium") return "bg-yellow-500 text-white";
    return "bg-primary text-primary-foreground";
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">AI Insights & Recommendations</h1>
        <p className="text-muted-foreground mt-1">Rule-based actionable insights powered by simulated sensor data</p>
      </div>

      <Badge variant="outline" className="text-primary border-primary">⚡ Insights update with simulated data every 3s</Badge>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight, i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {insight.icon}
                  <CardTitle className="text-lg">{insight.title}</CardTitle>
                </div>
                <Badge className={severityColor(insight.severity)}>{insight.severity}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <CardDescription className="text-sm">{insight.description}</CardDescription>
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                <p className="text-sm font-medium text-primary">💡 {insight.action}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SustainabilityInsights;
