import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useSimulatedData, type UserInputs } from "@/hooks/useSimulatedData";
import { Droplets, Thermometer, Wind, Gauge, AlertTriangle, CheckCircle, Info, Sprout, Zap } from "lucide-react";
import { toast } from "sonner";

const SustainabilityDashboard = () => {
  const [inputs, setInputs] = useState<UserInputs>({
    cropType: "rice",
    soilType: "loamy",
    farmSize: "5",
    weatherCondition: "sunny",
  });

  const { data, metrics, alerts, irrigationActive, optimized, startIrrigation, optimizeResources } = useSimulatedData(inputs);

  const handleIrrigation = () => {
    startIrrigation();
    toast.success("Irrigation started — water usage reduced by 25%");
  };

  const handleOptimize = () => {
    optimizeResources();
    toast.success("Resources optimized — efficiency improved by 32%");
  };

  const alertIcon = (type: string) => {
    if (type === "warning") return <AlertTriangle className="h-4 w-4" />;
    if (type === "success") return <CheckCircle className="h-4 w-4" />;
    return <Info className="h-4 w-4" />;
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Sustainability Dashboard</h1>
        <p className="text-muted-foreground mt-1">Monitor and optimize your farm resources in real-time</p>
      </div>

      {/* User Inputs */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><Sprout className="h-5 w-5 text-primary" />Farm Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Crop Type</Label>
              <Select value={inputs.cropType} onValueChange={(v) => setInputs((p) => ({ ...p, cropType: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="corn">Corn</SelectItem>
                  <SelectItem value="soybean">Soybean</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Soil Type</Label>
              <Select value={inputs.soilType} onValueChange={(v) => setInputs((p) => ({ ...p, soilType: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="loamy">Loamy</SelectItem>
                  <SelectItem value="clay">Clay</SelectItem>
                  <SelectItem value="sandy">Sandy</SelectItem>
                  <SelectItem value="silt">Silt</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Farm Size (acres)</Label>
              <Input type="number" min="1" value={inputs.farmSize} onChange={(e) => setInputs((p) => ({ ...p, farmSize: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Weather Condition</Label>
              <Select value={inputs.weatherCondition} onValueChange={(v) => setInputs((p) => ({ ...p, weatherCondition: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sunny">Sunny</SelectItem>
                  <SelectItem value="cloudy">Cloudy</SelectItem>
                  <SelectItem value="rainy">Rainy</SelectItem>
                  <SelectItem value="windy">Windy</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Simulated Real-Time Data */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="outline" className="text-primary border-primary">⚡ Simulated Real-Time Data</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Droplets className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Soil Moisture</p>
                  <p className="text-2xl font-bold">{data.soilMoisture}%</p>
                </div>
              </div>
              <Progress value={data.soilMoisture} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Thermometer className="h-8 w-8 text-red-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Temperature</p>
                  <p className="text-2xl font-bold">{data.temperature}°C</p>
                </div>
              </div>
              <Progress value={(data.temperature / 50) * 100} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Wind className="h-8 w-8 text-cyan-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Humidity</p>
                  <p className="text-2xl font-bold">{data.humidity}%</p>
                </div>
              </div>
              <Progress value={data.humidity} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Gauge className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Water Level</p>
                  <p className="text-2xl font-bold">{data.waterLevel}</p>
                </div>
              </div>
              <Badge className={data.waterLevel === "Low" ? "bg-destructive mt-3" : data.waterLevel === "High" ? "bg-blue-500 mt-3" : "bg-primary mt-3"}>
                {data.waterLevel}
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">Smart Alerts</h2>
          {alerts.map((a) => (
            <Alert key={a.id} variant={a.type === "warning" ? "destructive" : "default"}>
              {alertIcon(a.type)}
              <AlertTitle className="capitalize">{a.type}</AlertTitle>
              <AlertDescription>{a.message}</AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2"><Zap className="h-5 w-5 text-primary" />Automated Controls</CardTitle>
          <CardDescription>Simulated resource management actions</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button onClick={handleIrrigation} disabled={irrigationActive} className="shadow-glow">
            <Droplets className="mr-2 h-4 w-4" />
            {irrigationActive ? "Irrigation Active" : "Start Irrigation"}
          </Button>
          <Button onClick={handleOptimize} disabled={optimized} variant="secondary">
            <Zap className="mr-2 h-4 w-4" />
            {optimized ? "Resources Optimized" : "Optimize Resources"}
          </Button>
        </CardContent>
      </Card>

      {/* Sustainability Metrics */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Sustainability Metrics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-muted-foreground">Water Saved</p>
              <p className="text-3xl font-bold text-primary">{metrics.waterSaved}L</p>
              <Progress value={(metrics.waterSaved / 3000) * 100} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-muted-foreground">Carbon Reduction</p>
              <p className="text-3xl font-bold text-primary">{metrics.carbonReduction}%</p>
              <Progress value={metrics.carbonReduction} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-muted-foreground">Soil Health Score</p>
              <p className="text-3xl font-bold text-primary">{metrics.soilHealthScore}/100</p>
              <Progress value={metrics.soilHealthScore} className="mt-3" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityDashboard;
