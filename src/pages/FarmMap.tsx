import { MapPin, Maximize, Layers, Navigation, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface MarkerType {
  id: string;
  position: [number, number];
  label: string;
}

const FarmMap = () => {
  const { t } = useTranslation();
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState<string>("Loading GPS...");
  const [error, setError] = useState<string | null>(null);
  const [markers, setMarkers] = useState<MarkerType[]>([]);
  const [boundaryPoints, setBoundaryPoints] = useState<[number, number][]>([]);
  const [isMarkingBoundary, setIsMarkingBoundary] = useState(false);
  const [mapLayer, setMapLayer] = useState<"street" | "satellite">("street");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mapRef = useRef<L.Map | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setAddress("Location not available");
      toast({
        title: "Location Error",
        description: "Your browser doesn't support geolocation",
        variant: "destructive",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
          .then(res => res.json())
          .then(data => {
            setAddress(data.display_name || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          })
          .catch(() => {
            setAddress(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          });

        toast({
          title: "Location Found",
          description: "Your location has been detected successfully",
        });
      },
      (err) => {
        setError(err.message);
        setAddress("Location access denied");
        toast({
          title: "Location Error",
          description: "Please enable location access in your browser",
          variant: "destructive",
        });
      },
      { enableHighAccuracy: true }
    );
  }, [toast]);

  useEffect(() => {
    if (!location || !mapRef.current) return;

    const map = mapRef.current;

    const handleClick = (e: L.LeafletMouseEvent) => {
      if (isMarkingBoundary) {
        setBoundaryPoints([...boundaryPoints, [e.latlng.lat, e.latlng.lng]]);
        toast({
          title: "Point Added",
          description: `Boundary point ${boundaryPoints.length + 1} marked`,
        });
      }
    };

    map.on('click', handleClick);

    return () => {
      map.off('click', handleClick);
    };
  }, [location, isMarkingBoundary, boundaryPoints, toast]);

  // Update markers on map
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Clear existing markers (except the first one which is the current location)
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker && layer.getPopup()?.getContent() !== "Your Current Location") {
        map.removeLayer(layer);
      }
    });

    // Add new markers
    markers.forEach((marker) => {
      L.marker(marker.position)
        .addTo(map)
        .bindPopup(marker.label);
    });
  }, [markers]);

  // Update boundary polygon
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Remove existing polygons
    map.eachLayer((layer) => {
      if (layer instanceof L.Polygon) {
        map.removeLayer(layer);
      }
    });

    // Add new polygon if we have enough points
    if (boundaryPoints.length > 2) {
      L.polygon(boundaryPoints, {
        color: '#10b981',
        fillColor: '#10b981',
        fillOpacity: 0.3
      }).addTo(map);
    }
  }, [boundaryPoints]);

  const addMarker = () => {
    if (!location || !mapRef.current) return;
    const newMarker: MarkerType = {
      id: Date.now().toString(),
      position: [location.lat, location.lng],
      label: `Point ${markers.length + 1}`,
    };
    setMarkers([...markers, newMarker]);
    toast({
      title: "Marker Added",
      description: "New marker placed at current location",
    });
  };

  const calculateArea = () => {
    if (boundaryPoints.length < 3) return 0;
    
    // Simple polygon area calculation in square meters (approximate)
    let area = 0;
    const earthRadius = 6371000; // meters
    
    for (let i = 0; i < boundaryPoints.length; i++) {
      const j = (i + 1) % boundaryPoints.length;
      const lat1 = boundaryPoints[i][0] * Math.PI / 180;
      const lat2 = boundaryPoints[j][0] * Math.PI / 180;
      const lng1 = boundaryPoints[i][1] * Math.PI / 180;
      const lng2 = boundaryPoints[j][1] * Math.PI / 180;
      
      area += (lng2 - lng1) * (2 + Math.sin(lat1) + Math.sin(lat2));
    }
    
    area = Math.abs(area * earthRadius * earthRadius / 2);
    return (area / 4047).toFixed(2); // Convert to acres
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <h1 className="font-heading text-4xl font-bold mb-4">{t('farmMap.title')}</h1>
          <p className="text-lg text-muted-foreground">
            {t('farmMap.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <Card className={`lg:col-span-2 p-0 overflow-hidden animate-fade-in ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
            <div className={`relative ${isFullscreen ? 'h-screen' : 'h-[600px]'}`}>
              {location ? (
                <div 
                  ref={(el) => {
                    if (el && !mapRef.current) {
                      const map = L.map(el, {
                        center: [location.lat, location.lng],
                        zoom: 15,
                        scrollWheelZoom: true,
                      });

                      L.tileLayer(
                        mapLayer === "satellite"
                          ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                          : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
                        {
                          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        }
                      ).addTo(map);

                      // Add current location marker
                      L.marker([location.lat, location.lng])
                        .addTo(map)
                        .bindPopup("Your Current Location");

                      mapRef.current = map;
                    }
                  }}
                  className="h-full w-full"
                  style={{ height: "100%", width: "100%" }}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
                    <p className="text-lg font-semibold mb-2">{t('farmMap.detecting')}</p>
                    <p className="text-sm text-muted-foreground">{error || "Requesting location access..."}</p>
                  </div>
                </div>
              )}

              {/* Map Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 z-[1000]">
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="shadow-lg"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                >
                  <Maximize className="h-4 w-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="shadow-lg"
                  onClick={() => {
                    setMapLayer(mapLayer === "street" ? "satellite" : "street");
                    if (mapRef.current) {
                      mapRef.current.eachLayer((layer) => {
                        if (layer instanceof L.TileLayer) {
                          mapRef.current?.removeLayer(layer);
                        }
                      });
                      const newLayer = mapLayer === "street" 
                        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
                      L.tileLayer(newLayer).addTo(mapRef.current);
                    }
                  }}
                >
                  <Layers className="h-4 w-4" />
                </Button>
              </div>

              {/* Legend */}
              {location && (
                <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 shadow-lg z-[1000]">
                  <div className="text-sm font-semibold mb-2">{t('farmMap.legend')}</div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-primary rounded" />
                      <span>{t('farmMap.farmBoundary')} ({boundaryPoints.length} {t('farmMap.points')})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-blue-500 rounded-full" />
                      <span>{t('farmMap.markers')} ({markers.length})</span>
                    </div>
                    {isMarkingBoundary && (
                      <div className="flex items-center gap-2 text-primary">
                        <div className="w-4 h-4 bg-primary rounded animate-pulse" />
                        <span>{t('farmMap.clickToAdd')}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Farm Info Panel */}
          <div className="space-y-6">
            <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <h2 className="font-heading text-xl font-semibold mb-4">{t('farmMap.farmDetails')}</h2>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">{t('farmMap.location')}</div>
                  <div className="font-semibold text-sm">{address}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">{t('farmMap.totalArea')}</div>
                  <div className="font-semibold">
                    {boundaryPoints.length > 2 
                      ? `${calculateArea()} acres` 
                      : t('farmMap.notMarked')
                    }
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">{t('farmMap.coordinates')}</div>
                  <div className="text-sm font-mono">
                    {location 
                      ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`
                      : "--"
                    }
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">{t('farmMap.markers')}</div>
                  <div className="font-semibold">{markers.length} {t('farmMap.placed')}</div>
                </div>
                {location && (
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => {
                      navigator.geolocation.getCurrentPosition(
                        (position) => {
                          setLocation({ 
                            lat: position.coords.latitude, 
                            lng: position.coords.longitude 
                          });
                          toast({
                            title: "Location Updated",
                            description: "Your current location has been refreshed",
                          });
                        }
                      );
                    }}
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    {t('farmMap.updateLocation')}
                  </Button>
                )}
              </div>
            </Card>

            <Card className="p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="font-heading text-xl font-semibold mb-4">{t('farmMap.quickActions')}</h2>
              <div className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant={isMarkingBoundary ? "default" : "outline"}
                  onClick={() => {
                    setIsMarkingBoundary(!isMarkingBoundary);
                    toast({
                      title: isMarkingBoundary ? "Boundary Marking Off" : "Boundary Marking On",
                      description: isMarkingBoundary 
                        ? "Click the button again to resume marking" 
                        : "Click on the map to add boundary points",
                    });
                  }}
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  {isMarkingBoundary ? t('farmMap.stopMarking') : t('farmMap.markBoundary')}
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={addMarker}
                  disabled={!location}
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  {t('farmMap.addMarker')}
                </Button>
                {boundaryPoints.length > 0 && (
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    onClick={() => {
                      setBoundaryPoints([]);
                      setIsMarkingBoundary(false);
                      toast({
                        title: "Boundary Cleared",
                        description: "All boundary points have been removed",
                      });
                    }}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t('farmMap.clearBoundary')}
                  </Button>
                )}
                {markers.length > 0 && (
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    onClick={() => {
                      setMarkers([]);
                      toast({
                        title: "Markers Cleared",
                        description: "All markers have been removed",
                      });
                    }}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t('farmMap.clearMarkers')}
                  </Button>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <h3 className="font-heading font-semibold mb-3">{t('farmMap.mapFeatures')}</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">✓</Badge>
                  <span>{t('farmMap.gpsTracking')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">✓</Badge>
                  <span>{t('farmMap.satelliteModes')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">✓</Badge>
                  <span>{t('farmMap.zoomControls')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">✓</Badge>
                  <span>{t('farmMap.weatherSync')}</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmMap;
