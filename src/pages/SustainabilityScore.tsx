import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSimulatedData, type UserInputs } from "@/hooks/useSimulatedData";
import { Leaf, Droplets, Factory, HeartPulse } from "lucide-react";

const SustainabilityScore = () => {
  const [inputs, setInputs] = useState<UserInputs>({
    cropType: "rice",
    soilType: "loamy",
    farmSize: "5",
    weatherCondition: "sunny",
  });

  const { metrics } = useSimulatedData(inputs);
  const score = metrics.sustainabilityScore;

  const scoreColor = score >= 75 ? "text-primary" : score >= 50 ? "text-yellow-500" : "text-destructive";
  const scoreBg = score >= 75 ? "bg-primary" : score >= 50 ? "bg-yellow-500" : "bg-destructive";
  const scoreLabel = score >= 75 ? "Excellent" : score >= 50 ? "Average" : "Needs Improvement";

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Sustainability Score</h1>
        <p className="text-muted-foreground mt-1">Calculate and track your farm's eco-efficiency rating</p>
      </div>

      {/* Input Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Configure Your Farm</CardTitle>
          <CardDescription>Adjust parameters to see how they affect your score</CardDescription>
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
              <Label>Weather</Label>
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

      {/* Score Display */}
      <Card className="text-center">
        <CardContent className="pt-8 pb-8">
          <div className="relative inline-flex items-center justify-center w-48 h-48 rounded-full border-8 border-muted mb-4">
            <div className={`absolute inset-2 rounded-full ${scoreBg} opacity-10`} />
            <div className="text-center">
              <p className={`text-5xl font-bold ${scoreColor}`}>{score}</p>
              <p className="text-sm text-muted-foreground">/100</p>
            </div>
          </div>
          <p className={`text-xl font-semibold ${scoreColor}`}>{scoreLabel}</p>
          <Progress value={score} className="mt-6 max-w-md mx-auto h-3" />
        </CardContent>
      </Card>

      {/* Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <Droplets className="h-6 w-6 text-blue-500" />
              <p className="font-semibold text-foreground">Water Saved</p>
            </div>
            <p className="text-2xl font-bold text-foreground">{metrics.waterSaved} L</p>
            <Progress value={(metrics.waterSaved / 3000) * 100} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <Factory className="h-6 w-6 text-muted-foreground" />
              <p className="font-semibold text-foreground">Carbon Reduction</p>
            </div>
            <p className="text-2xl font-bold text-foreground">{metrics.carbonReduction}%</p>
            <Progress value={metrics.carbonReduction} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <HeartPulse className="h-6 w-6 text-primary" />
              <p className="font-semibold text-foreground">Soil Health</p>
            </div>
            <p className="text-2xl font-bold text-foreground">{metrics.soilHealthScore}/100</p>
            <Progress value={metrics.soilHealthScore} className="mt-2" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SustainabilityScore;
