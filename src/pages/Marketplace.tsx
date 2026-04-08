import { ShoppingCart, Star, Package, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

const Marketplace = () => {
  const { t } = useTranslation();
  // Mock product data - will be integrated with e-commerce backend
  const products = [
    {
      id: 1,
      name: "Mancozeb 75% WP",
      description: "Broad-spectrum fungicide for crop disease control",
      price: 480,
      unit: "1kg",
      brand: "UPL",
      rating: 4.5,
      reviews: 234,
      category: "Fungicide",
      recommended: true
    },
    {
      id: 2,
      name: "Bayer Confidor Insecticide",
      description: "Effective insecticide for sucking pests",
      price: 820,
      unit: "500ml",
      brand: "Bayer",
      rating: 4.7,
      reviews: 456,
      category: "Insecticide",
      recommended: true
    },
    {
      id: 3,
      name: "Coromandel Groshakti Fertilizer",
      description: "NPK complex for enhanced plant growth",
      price: 600,
      unit: "1kg",
      brand: "Coromandel",
      rating: 4.3,
      reviews: 189,
      category: "Fertilizer",
      recommended: false
    },
    {
      id: 4,
      name: "Neem Oil Organic Pesticide",
      description: "Natural pest control solution",
      price: 350,
      unit: "500ml",
      brand: "Organic India",
      rating: 4.6,
      reviews: 312,
      category: "Organic",
      recommended: false
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="font-heading text-4xl font-bold mb-4">{t('marketplace.title')}</h1>
          <p className="text-lg text-muted-foreground">
            {t('marketplace.subtitle')}
          </p>
        </div>

        {/* AI Recommendations Banner */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/30 animate-fade-in">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="font-heading text-xl font-semibold mb-2">{t('marketplace.aiRecommendations')}</h2>
              <p className="text-sm text-muted-foreground mb-3">
                {t('marketplace.aiDescription')}
              </p>
              <Badge variant="default" className="gap-1">
                <Star className="h-3 w-3" />
                {t('marketplace.personalizedTag')}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {product.recommended && (
                <div className="bg-gradient-primary text-white px-4 py-2 text-sm font-semibold flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  {t('marketplace.recommended')}
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{product.category}</Badge>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-semibold">{product.rating}</span>
                    <span className="text-muted-foreground">({product.reviews})</span>
                  </div>
                </div>

                <div className="mb-3">
                  <Package className="h-10 w-10 text-primary mb-3" />
                  <h3 className="font-heading text-lg font-semibold mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    by {product.brand}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-heading text-2xl font-bold text-primary">
                      ₹{product.price}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t('marketplace.per')} {product.unit}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t('marketplace.addToCart')}
                  </Button>
                  <Button variant="outline" size="sm">
                    {t('marketplace.details')}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
