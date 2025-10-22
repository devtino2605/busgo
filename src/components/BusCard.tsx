"use client";

import { Button } from "./ui/button";
import {
  Clock,
  MapPin,
  Users,
  Star,
  Wifi,
  Wind,
  Coffee,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from "./ui/badge";

interface BusCardProps {
  id: string;
  company: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  seatsAvailable: number;
  from: string;
  to: string;
  rating?: number;
  totalReviews?: number;
  busType?: string;
  amenities?: string[];
  isPopular?: boolean;
  discount?: number;
}

const BusCard = ({
  id,
  company,
  departureTime,
  arrivalTime,
  duration,
  price,
  seatsAvailable,
  from,
  to,
  rating = 4.5,
  totalReviews = 0,
  busType = "Ghế ngồi",
  amenities = [],
  isPopular = false,
  discount = 0,
}: BusCardProps) => {
  const router = useRouter();

  const handleSelect = () => {
    // Convert to query params for Next.js navigation
    const params = new URLSearchParams({
      busId: id,
      company,
      departureTime,
      arrivalTime,
      duration,
      price: price.toString(),
      from,
      to,
      rating: rating.toString(),
      totalReviews: totalReviews.toString(),
      busType,
      amenities: JSON.stringify(amenities),
      seatsAvailable: seatsAvailable.toString(),
      isPopular: isPopular.toString(),
      discount: discount.toString(),
    });

    router.push(`/trip-detail?${params.toString()}`);
  };

  const amenityIcons: Record<string, any> = {
    WiFi: Wifi,
    "Điều hòa": Wind,
    "Nước uống": Coffee,
    Massage: Sparkles,
    "Giải trí": Sparkles,
  };

  const finalPrice = discount > 0 ? price * (1 - discount / 100) : price;
  const isLowSeats = seatsAvailable <= 5;

  return (
    <div className="bg-card rounded-xl border-2 border-border p-6 hover:border-primary hover:shadow-2xl transition-all duration-300 hover-lift relative overflow-hidden group">
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute top-0 right-0">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-bl-lg font-semibold text-xs flex items-center gap-1 shadow-lg">
            <Sparkles className="w-3 h-3" />
            PHỔ BIẾN
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Section */}
        <div className="flex-1 space-y-4">
          {/* Company & Rating */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-1">
                {company}
              </h3>
              <Badge variant="outline" className="text-xs">
                {busType}
              </Badge>
            </div>
            <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-sm">{rating}</span>
              <span className="text-xs text-muted-foreground">
                ({totalReviews})
              </span>
            </div>
          </div>

          {/* Journey Timeline */}
          <div className="grid grid-cols-3 gap-4 items-center bg-muted/30 rounded-lg p-4">
            {/* Departure */}
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-1">
                {departureTime}
              </div>
              <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                <MapPin className="w-3 h-3" />
                {from}
              </div>
            </div>

            {/* Duration */}
            <div className="text-center relative">
              <div className="absolute inset-x-0 top-1/2 h-0.5 bg-border -translate-y-1/2"></div>
              <div className="relative bg-card border-2 border-primary rounded-full px-3 py-1 inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-primary" />
                <span className="text-xs font-semibold text-primary">
                  {duration}
                </span>
              </div>
            </div>

            {/* Arrival */}
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground mb-1">
                {arrivalTime}
              </div>
              <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                <MapPin className="w-3 h-3" />
                {to}
              </div>
            </div>
          </div>

          {/* Amenities & Seats */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Amenities */}
            <div className="flex items-center gap-2 flex-wrap">
              {amenities.slice(0, 4).map((amenity, index) => {
                const Icon = amenityIcons[amenity] || Sparkles;
                return (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs flex items-center gap-1"
                  >
                    <Icon className="w-3 h-3" />
                    {amenity}
                  </Badge>
                );
              })}
            </div>

            {/* Seats Available */}
            <div className="ml-auto">
              <Badge
                variant={isLowSeats ? "destructive" : "default"}
                className={`flex items-center gap-1 ${
                  isLowSeats ? "animate-pulse" : ""
                }`}
              >
                <Users className="w-3 h-3" />
                {seatsAvailable} chỗ trống
              </Badge>
            </div>
          </div>
        </div>

        {/* Right Section - Price & Action */}
        <div className="flex flex-col items-end gap-4 lg:min-w-[200px] border-t lg:border-t-0 lg:border-l border-border pt-4 lg:pt-0 lg:pl-6">
          <div className="text-right">
            {discount > 0 && (
              <div className="text-sm text-red-500 line-through mb-1">
                {price.toLocaleString()}đ
              </div>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-primary">
                {finalPrice.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">đ</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">/ hành khách</p>
          </div>

          <Button
            onClick={handleSelect}
            className="w-full font-bold text-base py-4 group-hover:scale-105 transition-transform"
            size="lg"
            variant="accent"
          >
            Chọn chuyến này
            <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">
              →
            </span>
          </Button>

          {isLowSeats && (
            <p className="text-xs text-red-600 font-semibold animate-pulse">
              ⚠️ Sắp hết chỗ - Đặt ngay!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusCard;
