"use client";

import { useRouter, usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BusCard from "@/components/BusCard";
import { ArrowLeft, Sparkles, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, use } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface SearchResultsProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function SearchResults({ searchParams }: SearchResultsProps) {
  const router = useRouter();
  const pathname = usePathname();

  // ✅ Unwrap searchParams with React.use() for Next.js 15
  const params = use(searchParams);

  // ✅ Get values from unwrapped params
  const from = (params.from as string) || "";
  const to = (params.to as string) || "";
  const date = (params.date as string) || "";
  const passengers = (params.passengers as string) || "1";

  // ✅ Get filter values from URL
  const sortBy = (params.sortBy as string) || "recommended";
  const departureTimeParam = (params.departureTime as string) || "";
  const selectedDepartureTime = departureTimeParam
    ? departureTimeParam.split(",")
    : [];
  const busTypesParam = (params.busTypes as string) || "";
  const selectedBusTypes = busTypesParam ? busTypesParam.split(",") : [];
  const priceMin = parseInt((params.priceMin as string) || "0");
  const priceMax = parseInt((params.priceMax as string) || "500000");
  const amenitiesParam = (params.amenities as string) || "";
  const selectedAmenities = amenitiesParam ? amenitiesParam.split(",") : [];
  const minRating = parseFloat((params.minRating as string) || "0");

  // ✅ Function to update URL parameters
  const updateParam = (key: string, value: string) => {
    const urlParams = new URLSearchParams(params as any);
    if (value) {
      urlParams.set(key, value);
    } else {
      urlParams.delete(key);
    }
    router.push(`${pathname}?${urlParams.toString()}`);
  };

  // ✅ Function to toggle multi-select filters
  const toggleArrayParam = (
    key: string,
    value: string,
    currentArray: string[]
  ) => {
    const newArray = currentArray.includes(value)
      ? currentArray.filter((v) => v !== value)
      : [...currentArray, value];
    updateParam(key, newArray.join(","));
  };

  // ✅ Reset all filters
  const resetFilters = () => {
    const params = new URLSearchParams();
    params.set("from", from);
    params.set("to", to);
    params.set("date", date);
    params.set("passengers", passengers);
    router.push(`${pathname}?${params.toString()}`);
  };

  // Autocomplete states (still need client state for UI)
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  // Popular cities for suggestions
  const popularCities = [
    "Hà Nội",
    "TP. Hồ Chí Minh",
    "Đà Nẵng",
    "Hải Phòng",
    "Cần Thơ",
    "Nha Trang",
    "Huế",
    "Đà Lạt",
    "Vũng Tàu",
    "Quy Nhơn",
    "Hạ Long",
    "Sa Pa",
    "Phan Thiết",
    "Vinh",
    "Buôn Ma Thuột",
  ];

  // Filter cities based on input
  const getFilteredCities = (input: string) => {
    if (!input) return popularCities;
    return popularCities.filter((city) =>
      city.toLowerCase().includes(input.toLowerCase())
    );
  };

  // Mock bus data
  const allBuses = [
    {
      id: "1",
      company: "Phương Trang Express",
      departureTime: "08:00",
      arrivalTime: "14:00",
      duration: "6h 00m",
      price: 250000,
      seatsAvailable: 12,
      from: from || "Hà Nội",
      to: to || "Đà Nẵng",
      rating: 4.8,
      totalReviews: 1250,
      busType: "Giường nằm",
      amenities: ["WiFi", "Điều hòa", "Nước uống"],
      isPopular: true,
      discount: 15,
    },
    {
      id: "2",
      company: "Mai Linh Express",
      departureTime: "10:30",
      arrivalTime: "17:00",
      duration: "6h 30m",
      price: 220000,
      seatsAvailable: 8,
      from: from || "Hà Nội",
      to: to || "Đà Nẵng",
      rating: 4.6,
      totalReviews: 890,
      busType: "Ghế ngồi",
      amenities: ["WiFi", "Điều hòa"],
      isPopular: false,
      discount: 0,
    },
    {
      id: "3",
      company: "Kumho Samco",
      departureTime: "13:00",
      arrivalTime: "19:30",
      duration: "6h 30m",
      price: 280000,
      seatsAvailable: 15,
      from: from || "Hà Nội",
      to: to || "Đà Nẵng",
      rating: 4.9,
      totalReviews: 2100,
      busType: "Giường nằm VIP",
      amenities: ["WiFi", "Điều hòa", "Nước uống", "Massage"],
      isPopular: true,
      discount: 10,
    },
    {
      id: "4",
      company: "Hoàng Long",
      departureTime: "16:00",
      arrivalTime: "22:30",
      duration: "6h 30m",
      price: 300000,
      seatsAvailable: 5,
      from: from || "Hà Nội",
      to: to || "Đà Nẵng",
      rating: 4.7,
      totalReviews: 650,
      busType: "Giường nằm VIP",
      amenities: ["WiFi", "Điều hòa", "Nước uống", "Massage", "Giải trí"],
      isPopular: false,
      discount: 20,
    },
  ];

  // Helper function to get time period
  const getTimePeriod = (time: string) => {
    const hour = parseInt(time.split(":")[0]);
    if (hour >= 0 && hour < 6) return "night";
    if (hour >= 6 && hour < 12) return "morning";
    if (hour >= 12 && hour < 18) return "afternoon";
    return "evening";
  };

  // Advanced filter logic
  const filteredBuses = allBuses.filter((bus) => {
    // Price range filter
    if (bus.price < priceMin || bus.price > priceMax) return false;

    // Departure time filter
    if (selectedDepartureTime.length > 0) {
      const period = getTimePeriod(bus.departureTime);
      if (!selectedDepartureTime.includes(period)) return false;
    }

    // Bus type filter
    if (selectedBusTypes.length > 0) {
      if (!selectedBusTypes.includes(bus.busType)) return false;
    }

    // Amenities filter
    if (selectedAmenities.length > 0) {
      const hasAllAmenities = selectedAmenities.every((amenity) =>
        bus.amenities.includes(amenity)
      );
      if (!hasAllAmenities) return false;
    }

    // Rating filter
    if (bus.rating < minRating) return false;

    return true;
  });

  // Sort buses
  const sortedBuses = [...filteredBuses].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "departure":
        return a.departureTime.localeCompare(b.departureTime);
      case "duration":
        return a.duration.localeCompare(b.duration);
      case "rating":
        return b.rating - a.rating;
      case "seats":
        return b.seatsAvailable - a.seatsAvailable;
      case "recommended":
      default:
        if (a.isPopular && !b.isPopular) return -1;
        if (!a.isPopular && b.isPopular) return 1;
        return b.rating - a.rating;
    }
  });

  const buses = sortedBuses;

  // Calculate active filters count
  const activeFiltersCount =
    selectedDepartureTime.length +
    selectedBusTypes.length +
    selectedAmenities.length +
    (minRating > 0 ? 1 : 0) +
    (priceMin > 0 || priceMax < 500000 ? 1 : 0);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/20">
      <Navbar />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => router.push("/")}
            className="mb-6 hover-lift"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại tìm kiếm
          </Button>

          {/* Search Summary Header */}
          <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-6 md:p-8 rounded-xl shadow-xl mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <h1 className="text-2xl md:text-3xl font-bold">
                  Kết quả tìm kiếm
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm md:text-base">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="font-semibold">{from}</span>
                  <span>→</span>
                  <span className="font-semibold">{to}</span>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                >
                  📅 {date}
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                >
                  👥 {passengers} hành khách
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-green-500/90 text-white border-green-600 animate-pulse"
                >
                  ✨ {buses.length} chuyến xe khả dụng
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-1 space-y-4">
              <div className="bg-card p-5 rounded-lg border border-border shadow-md sticky top-4 overflow-y-scroll no-scrollbar max-h-[100vh]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-foreground">
                    Bộ lọc & Tìm kiếm
                  </h2>
                  {activeFiltersCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={resetFilters}
                      className="text-xs"
                    >
                      Xóa lọc ({activeFiltersCount})
                    </Button>
                  )}
                </div>
                <Separator className="my-3" />

                {/* From - To - Passengers */}
                <div className="space-y-3 mb-4">
                  {/* Điểm đi */}
                  <div className="relative">
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">
                      Điểm đi
                    </label>
                    <input
                      type="text"
                      value={from}
                      onChange={(e) => updateParam("from", e.target.value)}
                      onFocus={() => setShowFromSuggestions(true)}
                      onBlur={() =>
                        setTimeout(() => setShowFromSuggestions(false), 200)
                      }
                      placeholder="VD: Hà Nội, TP.HCM..."
                      className="w-full px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {showFromSuggestions && (
                      <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-md shadow-lg max-h-60 overflow-y-auto">
                        {getFilteredCities(from).map((city, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              updateParam("from", city);
                              setShowFromSuggestions(false);
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2"
                          >
                            <span className="text-muted-foreground">📍</span>
                            {city}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Điểm đến */}
                  <div className="relative">
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">
                      Điểm đến
                    </label>
                    <input
                      type="text"
                      value={to}
                      onChange={(e) => updateParam("to", e.target.value)}
                      onFocus={() => setShowToSuggestions(true)}
                      onBlur={() =>
                        setTimeout(() => setShowToSuggestions(false), 200)
                      }
                      placeholder="VD: Đà Nẵng, Nha Trang..."
                      className="w-full px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {showToSuggestions && (
                      <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-md shadow-lg max-h-60 overflow-y-auto">
                        {getFilteredCities(to).map((city, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              updateParam("to", city);
                              setShowToSuggestions(false);
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-uted transition-colors flex items-center gap-2"
                          >
                            <span className="text-muted-foreground">📍</span>
                            {city}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Số lượng ghế */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">
                      Số lượng ghế
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={passengers}
                      onChange={(e) =>
                        updateParam("passengers", e.target.value)
                      }
                      className="w-full px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
                <Separator className="my-3" />

                {/* Sort By */}
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-medium text-muted-foreground">
                    Sắp xếp theo
                  </label>
                  <Select
                    value={sortBy}
                    onValueChange={(value) => updateParam("sortBy", value)}
                  >
                    <SelectTrigger className="w-full h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recommended">Đề xuất</SelectItem>
                      <SelectItem value="price-low">Giá: Thấp → Cao</SelectItem>
                      <SelectItem value="price-high">
                        Giá: Cao → Thấp
                      </SelectItem>
                      <SelectItem value="departure">Giờ khởi hành</SelectItem>
                      <SelectItem value="duration">
                        Thời gian ngắn nhất
                      </SelectItem>
                      <SelectItem value="rating">Đánh giá cao nhất</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator className="my-3" />

                {/* Departure Time Filter */}
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-medium text-muted-foreground">
                    Giờ khởi hành
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: "morning", label: "Sáng", time: "06-12h" },
                      { id: "afternoon", label: "Chiều", time: "12-18h" },
                      { id: "evening", label: "Tối", time: "18-24h" },
                      { id: "night", label: "Đêm", time: "00-06h" },
                    ].map((period) => (
                      <button
                        key={period.id}
                        onClick={() =>
                          toggleArrayParam(
                            "departureTime",
                            period.id,
                            selectedDepartureTime
                          )
                        }
                        className={`px-3 py-2 text-xs rounded-md border transition-colors ${
                          selectedDepartureTime.includes(period.id)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border hover:border-primary"
                        }`}
                      >
                        <div className="font-medium">{period.label}</div>
                        <div className="text-[10px] opacity-70">
                          {period.time}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                <Separator className="my-3" />

                {/* Bus Type Filter */}
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-medium text-muted-foreground">
                    Loại xe
                  </label>
                  <div className="space-y-1.5">
                    {["Ghế ngồi", "Giường nằm", "Giường nằm VIP"].map(
                      (type) => (
                        <button
                          key={type}
                          onClick={() =>
                            toggleArrayParam("busTypes", type, selectedBusTypes)
                          }
                          className={`w-full px-3 py-2 text-xs rounded-md border transition-colors text-left ${
                            selectedBusTypes.includes(type)
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background border-border hover:border-primary"
                          }`}
                        >
                          {type}
                        </button>
                      )
                    )}
                  </div>
                </div>
                <Separator className="my-3" />

                {/* Price Range Filter */}
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-medium text-muted-foreground">
                    Khoảng giá
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Từ:</span>
                      <span className="font-medium">
                        {priceMin.toLocaleString()}đ
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      step="50000"
                      value={priceMin}
                      onChange={(e) => updateParam("priceMin", e.target.value)}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span>Đến:</span>
                      <span className="font-medium">
                        {priceMax.toLocaleString()}đ
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      step="50000"
                      value={priceMax}
                      onChange={(e) => updateParam("priceMax", e.target.value)}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
                <Separator className="my-3" />

                {/* Amenities Filter */}
                <div className="space-y-2 mb-4">
                  <label className="text-xs font-medium text-muted-foreground">
                    Tiện nghi
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {["WiFi", "Điều hòa", "Nước uống", "Massage"].map(
                      (amenity) => (
                        <button
                          key={amenity}
                          onClick={() =>
                            toggleArrayParam(
                              "amenities",
                              amenity,
                              selectedAmenities
                            )
                          }
                          className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors ${
                            selectedAmenities.includes(amenity)
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background border-border hover:border-primary"
                          }`}
                        >
                          {amenity}
                        </button>
                      )
                    )}
                  </div>
                </div>
                <Separator className="my-3" />

                {/* Rating Filter */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">
                    Đánh giá tối thiểu
                  </label>
                  <div className="space-y-1.5">
                    {[4.5, 4.0, 3.5, 0].map((rating) => (
                      <button
                        key={rating}
                        onClick={() =>
                          updateParam("minRating", rating.toString())
                        }
                        className={`w-full px-3 py-2 text-xs rounded-md border transition-colors text-left flex items-center gap-1.5 ${
                          minRating === rating
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background border-border hover:border-primary"
                        }`}
                      >
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {rating === 0 ? "Tất cả" : `${rating}+ trở lên`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Results List */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-4 bg-card/50 backdrop-blur-sm p-4 rounded-lg border border-border">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-foreground">
                    Tìm thấy {buses.length} chuyến xe
                  </span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {sortBy === "recommended" && "⭐ Đề xuất"}
                  {sortBy === "price-low" && "💰 Giá thấp"}
                  {sortBy === "price-high" && "💎 Giá cao"}
                  {sortBy === "departure" && "🕐 Giờ khởi hành"}
                  {sortBy === "rating" && "⭐ Đánh giá"}
                </Badge>
              </div>

              {/* Bus Cards */}
              <div className="space-y-4">
                {buses.map((bus, index) => (
                  <div
                    key={bus.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <BusCard {...bus} />
                  </div>
                ))}
              </div>

              {buses.length === 0 && (
                <div className="text-center py-16 bg-card rounded-xl border border-border">
                  <div className="text-6xl mb-4">😔</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Không tìm thấy chuyến xe phù hợp
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Vui lòng thử điều chỉnh bộ lọc hoặc tìm kiếm lại
                  </p>
                  <Button onClick={() => router.push("/")}>Tìm kiếm lại</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
