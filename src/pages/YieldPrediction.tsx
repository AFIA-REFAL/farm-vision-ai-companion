import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Loader2, Sprout, Droplets, ThermometerSun } from "lucide-react";

const YieldPrediction = () => {
  const [soilData, setSoilData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph: "",
    moisture: "",
    temperature: "",
    cropType: ""
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!soilData.nitrogen || !soilData.phosphorus || !soilData.potassium || !soilData.ph || !soilData.cropType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required soil parameters",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis - In production, this would call an AI model
    setTimeout(() => {
      const mockPrediction = {
        months: [
          { month: "Month 1", yield: "850 kg/hectare", confidence: "High" },
          { month: "Month 2", yield: "920 kg/hectare", confidence: "High" },
          { month: "Month 3", yield: "1100 kg/hectare", confidence: "Medium" },
          { month: "Month 4", yield: "1250 kg/hectare", confidence: "High" },
          { month: "Month 5", yield: "1180 kg/hectare", confidence: "Medium" },
          { month: "Month 6", yield: "980 kg/hectare", confidence: "Medium" }
        ],
        pesticides: [
          { name: "Neem Oil", dosage: "2-3 ml/liter", timing: "Early morning or evening" },
          { name: "Pyrethrin", dosage: "1 ml/liter", timing: "Before flowering stage" }
        ],
        fertilizers: [
          { name: "NPK 19:19:19", dosage: "50 kg/hectare", timing: "Every 15 days" },
          { name: "Urea", dosage: "25 kg/hectare", timing: "After 30 days of sowing" },
          { name: "Organic Compost", dosage: "2 tons/hectare", timing: "Before planting" }
        ],
        soilHealth: "Good - pH is optimal for " + soilData.cropType,
        recommendations: "Based on your soil analysis, maintain regular irrigation and apply organic matter to improve soil structure."
      };
      
      setPrediction(mockPrediction);
      setIsAnalyzing(false);
      toast({
        title: "Analysis Complete",
        description: "Your yield prediction is ready!"
      });
    }, 2000);
  };

  const handleReset = () => {
    setSoilData({
      nitrogen: "",
      phosphorus: "",
      potassium: "",
      ph: "",
      moisture: "",
      temperature: "",
      cropType: ""
    });
    setPrediction(null);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">Yield Prediction 📊</h1>
          <p className="text-lg text-muted-foreground">
            Analyze your soil and get AI-powered yield predictions for the next 6 months
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <Card className="p-6 animate-fade-in">
            <h2 className="font-heading text-2xl font-semibold mb-6 flex items-center gap-2">
              <Sprout className="h-6 w-6 text-primary" />
              Soil Analysis Parameters
            </h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="cropType" className="font-semibold">Crop Type *</Label>
                <Input
                  id="cropType"
                  value={soilData.cropType}
                  onChange={(e) => setSoilData({...soilData, cropType: e.target.value})}
                  placeholder="e.g., Rice, Wheat, Cotton"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nitrogen" className="font-semibold">Nitrogen (N) * <span className="text-xs text-muted-foreground">kg/ha</span></Label>
                  <Input
                    id="nitrogen"
                    type="number"
                    value={soilData.nitrogen}
                    onChange={(e) => setSoilData({...soilData, nitrogen: e.target.value})}
                    placeholder="0-300"
                  />
                </div>

                <div>
                  <Label htmlFor="phosphorus" className="font-semibold">Phosphorus (P) * <span className="text-xs text-muted-foreground">kg/ha</span></Label>
                  <Input
                    id="phosphorus"
                    type="number"
                    value={soilData.phosphorus}
                    onChange={(e) => setSoilData({...soilData, phosphorus: e.target.value})}
                    placeholder="0-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="potassium" className="font-semibold">Potassium (K) * <span className="text-xs text-muted-foreground">kg/ha</span></Label>
                  <Input
                    id="potassium"
                    type="number"
                    value={soilData.potassium}
                    onChange={(e) => setSoilData({...soilData, potassium: e.target.value})}
                    placeholder="0-300"
                  />
                </div>

                <div>
                  <Label htmlFor="ph" className="font-semibold">pH Level * <span className="text-xs text-muted-foreground">0-14</span></Label>
                  <Input
                    id="ph"
                    type="number"
                    step="0.1"
                    value={soilData.ph}
                    onChange={(e) => setSoilData({...soilData, ph: e.target.value})}
                    placeholder="4.0-8.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="moisture" className="font-semibold flex items-center gap-1">
                    <Droplets className="h-4 w-4" /> Moisture <span className="text-xs text-muted-foreground">%</span>
                  </Label>
                  <Input
                    id="moisture"
                    type="number"
                    value={soilData.moisture}
                    onChange={(e) => setSoilData({...soilData, moisture: e.target.value})}
                    placeholder="0-100"
                  />
                </div>

                <div>
                  <Label htmlFor="temperature" className="font-semibold flex items-center gap-1">
                    <ThermometerSun className="h-4 w-4" /> Temperature <span className="text-xs text-muted-foreground">°C</span>
                  </Label>
                  <Input
                    id="temperature"
                    type="number"
                    value={soilData.temperature}
                    onChange={(e) => setSoilData({...soilData, temperature: e.target.value})}
                    placeholder="15-45"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing}
                  className="flex-1 bg-primary hover:bg-primary/90 font-semibold"
                >
                  {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isAnalyzing ? "Analyzing..." : "Analyze Soil"}
                </Button>
                <Button 
                  onClick={handleReset} 
                  variant="outline"
                  disabled={isAnalyzing}
                >
                  Reset
                </Button>
              </div>
            </div>
          </Card>

          {/* Results Section */}
          <div className="space-y-6">
            {prediction ? (
              <>
                {/* 6-Month Yield Prediction */}
                <Card className="p-6 animate-fade-in">
                  <h2 className="font-heading text-2xl font-semibold mb-4">
                    6-Month Yield Forecast
                  </h2>
                  <div className="space-y-3">
                    {prediction.months.map((month: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg">
                        <span className="font-semibold">{month.month}</span>
                        <div className="text-right">
                          <div className="font-bold text-primary">{month.yield}</div>
                          <div className="text-xs text-muted-foreground">Confidence: {month.confidence}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Soil Health */}
                <Card className="p-6 animate-fade-in bg-green-50 dark:bg-green-950/20">
                  <h3 className="font-heading text-xl font-semibold mb-2">Soil Health Status</h3>
                  <p className="text-sm">{prediction.soilHealth}</p>
                  <p className="text-sm mt-2 text-muted-foreground">{prediction.recommendations}</p>
                </Card>

                {/* Pesticides */}
                <Card className="p-6 animate-fade-in">
                  <h3 className="font-heading text-xl font-semibold mb-4">Recommended Pesticides</h3>
                  <div className="space-y-3">
                    {prediction.pesticides.map((pesticide: any, idx: number) => (
                      <div key={idx} className="border-l-4 border-primary pl-4 py-2">
                        <div className="font-semibold">{pesticide.name}</div>
                        <div className="text-sm text-muted-foreground">Dosage: {pesticide.dosage}</div>
                        <div className="text-sm text-muted-foreground">Timing: {pesticide.timing}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Fertilizers */}
                <Card className="p-6 animate-fade-in">
                  <h3 className="font-heading text-xl font-semibold mb-4">Recommended Fertilizers</h3>
                  <div className="space-y-3">
                    {prediction.fertilizers.map((fertilizer: any, idx: number) => (
                      <div key={idx} className="border-l-4 border-green-600 pl-4 py-2">
                        <div className="font-semibold">{fertilizer.name}</div>
                        <div className="text-sm text-muted-foreground">Dosage: {fertilizer.dosage}</div>
                        <div className="text-sm text-muted-foreground">Timing: {fertilizer.timing}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </>
            ) : (
              <Card className="p-12 text-center animate-fade-in">
                <Sprout className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-heading text-xl font-semibold mb-2">No Analysis Yet</h3>
                <p className="text-muted-foreground">
                  Fill in the soil parameters and click "Analyze Soil" to get your yield prediction
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YieldPrediction;
