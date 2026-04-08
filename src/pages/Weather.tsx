import { Cloud, Droplets, Wind, Thermometer, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

const Weather = () => {
  const { t } = useTranslation();
  // Mock weather data - will be replaced with OpenWeatherMap API
  const currentWeather = {
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    rainProbability: 40,
    condition: "Partly Cloudy",
    alerts: [
      "High temperature expected tomorrow - consider irrigation",
      "Moderate rain forecast in 3 days - plan pesticide application accordingly"
    ]
  };

  const forecast = [
    { day: "Today", temp: 28, condition: "Partly Cloudy", rain: 40 },
    { day: "Tomorrow", temp: 32, condition: "Sunny", rain: 10 },
    { day: "Wed", temp: 29, condition: "Cloudy", rain: 60 },
    { day: "Thu", temp: 26, condition: "Rainy", rain: 80 },
    { day: "Fri", temp: 27, condition: "Partly Cloudy", rain: 30 },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="font-heading text-4xl font-bold mb-4">{t('weather.title')}</h1>
          <p className="text-lg text-muted-foreground">
            {t('weather.subtitle')}
          </p>
        </div>

        {/* Alerts */}
        {currentWeather.alerts.length > 0 && (
          <Card className="p-6 mb-8 bg-gradient-to-r from-accent/10 to-primary/10 border-2 border-accent/30 animate-fade-in">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="font-heading text-xl font-semibold mb-3">{t('weather.alerts')}</h2>
                <ul className="space-y-2">
                  {currentWeather.alerts.map((alert, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      <span className="text-sm">{alert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        )}

        {/* Current Weather */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-primary to-primary-light text-white animate-fade-in">
            <Thermometer className="h-8 w-8 mb-3 opacity-80" />
            <div className="font-heading text-4xl font-bold mb-1">
              {currentWeather.temperature}°C
            </div>
            <div className="text-sm opacity-90">{t('weather.temperature')}</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-accent to-accent-light animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <Droplets className="h-8 w-8 mb-3 opacity-80" />
            <div className="font-heading text-4xl font-bold mb-1">
              {currentWeather.humidity}%
            </div>
            <div className="text-sm opacity-90">{t('weather.humidity')}</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary-light to-accent animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Wind className="h-8 w-8 mb-3 opacity-80" />
            <div className="font-heading text-4xl font-bold mb-1">
              {currentWeather.windSpeed}
            </div>
            <div className="text-sm opacity-90">{t('weather.wind')}</div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary to-accent animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Cloud className="h-8 w-8 mb-3 opacity-80" />
            <div className="font-heading text-4xl font-bold mb-1">
              {currentWeather.rainProbability}%
            </div>
            <div className="text-sm opacity-90">{t('weather.rainChance')}</div>
          </Card>
        </div>

        {/* 5-Day Forecast */}
        <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <h2 className="font-heading text-2xl font-semibold mb-6">{t('weather.forecast')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {forecast.map((day, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-center"
              >
                <div className="font-semibold mb-2">{day.day}</div>
                <Cloud className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="font-heading text-2xl font-bold mb-1">
                  {day.temp}°C
                </div>
                <div className="text-xs text-muted-foreground mb-2">
                  {day.condition}
                </div>
                <Badge variant="secondary" className="text-xs">
                  <Droplets className="h-3 w-3 mr-1" />
                  {day.rain}%
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Weather;
