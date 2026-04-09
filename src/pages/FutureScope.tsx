import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Wifi, Droplets, Brain, Satellite, BarChart3 } from "lucide-react";

const roadmap = [
  {
    icon: Wifi,
    title: "IoT Sensor Integration",
    description: "Connect real soil moisture, temperature, and humidity sensors via LoRaWAN or Zigbee protocols for live data streams.",
    status: "Planned",
    timeline: "Q3 2026",
  },
  {
    icon: Brain,
    title: "AI Predictive Models",
    description: "Deploy machine learning models trained on historical crop and weather data to predict yields, pest outbreaks, and optimal planting windows.",
    status: "Research",
    timeline: "Q4 2026",
  },
  {
    icon: Droplets,
    title: "Automated Irrigation Systems",
    description: "Hardware-controlled drip irrigation that adjusts water flow automatically based on real-time sensor readings and AI recommendations.",
    status: "Planned",
    timeline: "Q1 2027",
  },
  {
    icon: Satellite,
    title: "Satellite Imagery Analysis",
    description: "Use multispectral satellite data for NDVI mapping, crop health monitoring, and large-scale farm surveillance.",
    status: "Research",
    timeline: "Q2 2027",
  },
  {
    icon: Cpu,
    title: "Edge Computing Nodes",
    description: "Deploy edge devices on-farm for low-latency data processing, reducing cloud dependency and enabling offline operation.",
    status: "Concept",
    timeline: "Q3 2027",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics Dashboard",
    description: "Multi-season trend analysis, ROI calculators, and predictive sustainability scoring with exportable reports.",
    status: "Planned",
    timeline: "Q2 2027",
  },
];

const statusColor = (s: string) => {
  if (s === "Planned") return "bg-primary text-primary-foreground";
  if (s === "Research") return "bg-yellow-500 text-white";
  return "bg-muted text-muted-foreground";
};

const FutureScope = () => {
  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Future Scope</h1>
        <p className="text-muted-foreground mt-1">Upcoming features and technology integrations on our roadmap</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roadmap.map((item, i) => (
          <Card key={i} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <item.icon className="h-8 w-8 text-primary" />
                <Badge className={statusColor(item.status)}>{item.status}</Badge>
              </div>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Expected: <span className="font-medium text-foreground">{item.timeline}</span></p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FutureScope;
