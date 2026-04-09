import { useState, useEffect, useCallback } from "react";

export interface SimulatedData {
  soilMoisture: number;
  temperature: number;
  humidity: number;
  waterLevel: "Low" | "Medium" | "High";
}

export interface UserInputs {
  cropType: string;
  soilType: string;
  farmSize: string;
  weatherCondition: string;
}

export interface SustainabilityMetrics {
  waterSaved: number;
  carbonReduction: number;
  soilHealthScore: number;
  sustainabilityScore: number;
}

export interface Alert {
  id: string;
  type: "warning" | "info" | "success";
  message: string;
}

function randomBetween(min: number, max: number) {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

function getWaterLevel(moisture: number): "Low" | "Medium" | "High" {
  if (moisture < 35) return "Low";
  if (moisture < 65) return "High";
  return "Medium";
}

export function useSimulatedData(inputs: UserInputs) {
  const [data, setData] = useState<SimulatedData>({
    soilMoisture: 55,
    temperature: 28,
    humidity: 60,
    waterLevel: "Medium",
  });

  const [metrics, setMetrics] = useState<SustainabilityMetrics>({
    waterSaved: 1250,
    carbonReduction: 18,
    soilHealthScore: 72,
    sustainabilityScore: 68,
  });

  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [irrigationActive, setIrrigationActive] = useState(false);
  const [optimized, setOptimized] = useState(false);

  // Simulate real-time data changes
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const newMoisture = Math.max(10, Math.min(95, prev.soilMoisture + randomBetween(-5, 5)));
        const newTemp = Math.max(15, Math.min(45, prev.temperature + randomBetween(-2, 2)));
        const newHumidity = Math.max(20, Math.min(95, prev.humidity + randomBetween(-3, 3)));
        return {
          soilMoisture: newMoisture,
          temperature: newTemp,
          humidity: newHumidity,
          waterLevel: getWaterLevel(newMoisture),
        };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Generate alerts based on data
  useEffect(() => {
    const newAlerts: Alert[] = [];
    if (data.soilMoisture < 40) {
      newAlerts.push({ id: "low-moisture", type: "warning", message: "Low soil moisture detected — irrigation recommended" });
    }
    if (data.temperature > 35) {
      newAlerts.push({ id: "heat", type: "warning", message: "High temperature alert — protect crops from heat stress" });
    }
    if (data.humidity > 80) {
      newAlerts.push({ id: "disease", type: "warning", message: "High humidity — increased risk of fungal disease" });
    }
    if (data.soilMoisture >= 40 && data.temperature <= 35 && data.humidity <= 80) {
      newAlerts.push({ id: "optimal", type: "success", message: "Optimal planting conditions detected" });
    }
    if (inputs.weatherCondition === "rainy") {
      newAlerts.push({ id: "rain", type: "info", message: "Rain expected — reduce irrigation schedule" });
    }
    setAlerts(newAlerts);
  }, [data, inputs.weatherCondition]);

  // Calculate sustainability score based on inputs
  useEffect(() => {
    let score = 50;
    if (inputs.cropType) score += 5;
    if (inputs.soilType === "loamy") score += 10;
    else if (inputs.soilType === "clay") score += 5;
    if (inputs.weatherCondition === "rainy") score += 10;
    else if (inputs.weatherCondition === "cloudy") score += 5;
    if (data.soilMoisture >= 40 && data.soilMoisture <= 70) score += 10;
    if (data.temperature >= 20 && data.temperature <= 32) score += 10;
    if (irrigationActive) score += 5;
    if (optimized) score += 10;
    score = Math.min(100, score);

    setMetrics({
      waterSaved: irrigationActive ? 2450 : 1250,
      carbonReduction: optimized ? 32 : 18,
      soilHealthScore: Math.min(100, 60 + (inputs.soilType === "loamy" ? 20 : 10) + (optimized ? 10 : 0)),
      sustainabilityScore: score,
    });
  }, [inputs, data, irrigationActive, optimized]);

  const startIrrigation = useCallback(() => {
    setIrrigationActive(true);
    setData((prev) => ({ ...prev, soilMoisture: Math.min(95, prev.soilMoisture + 20) }));
  }, []);

  const optimizeResources = useCallback(() => {
    setOptimized(true);
  }, []);

  return { data, metrics, alerts, irrigationActive, optimized, startIrrigation, optimizeResources };
}
