"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, Bus, Star, Users, TrendingUp, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Chuyến xe sắp khởi hành theo 3 miền
const upcomingTrips = {
  north: [
    {
      id: 1,
      from: "Hà Nội",
      to: "Hải Phòng",
      busCompany: "Phương Trang",
      busType: "Limousine 24 giường",
      departureTime: "06:00",
      date: "Hôm nay",
      duration: "2h 30m",
      price: 180000,
      originalPrice: 250000,
      discount: 28,
      rating: 4.8,
      reviews: 1245,
      seatsLeft: 3,
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Nước uống", "Máy lạnh"],
    },
    {
      id: 2,
      from: "Hà Nội",
      to: "Sapa",
      busCompany: "Sao Việt",
      busType: "Giường nằm 40 chỗ",
      departureTime: "21:30",
      date: "Hôm nay",
      duration: "5h 45m",
      price: 320000,
      originalPrice: 400000,
      discount: 20,
      rating: 4.7,
      reviews: 892,
      seatsLeft: 8,
      image:
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Chăn ấm", "Nước suối"],
    },
    {
      id: 3,
      from: "Hà Nội",
      to: "Ninh Bình",
      busCompany: "Hoàng Long",
      busType: "Ghế ngồi 45 chỗ",
      departureTime: "08:30",
      date: "Hôm nay",
      duration: "2h 15m",
      price: 120000,
      originalPrice: 150000,
      discount: 20,
      rating: 4.6,
      reviews: 634,
      seatsLeft: 12,
      image:
        "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&h=300&fit=crop",
      amenities: ["Máy lạnh", "Nước uống"],
    },
    {
      id: 4,
      from: "Hà Nội",
      to: "Vinh",
      busCompany: "Kumho",
      busType: "Limousine VIP",
      departureTime: "14:00",
      date: "Hôm nay",
      duration: "4h 30m",
      price: 280000,
      originalPrice: 350000,
      discount: 20,
      rating: 4.9,
      reviews: 1567,
      seatsLeft: 5,
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Massage", "Snack"],
    },
  ],
  central: [
    {
      id: 5,
      from: "Đà Nẵng",
      to: "Huế",
      busCompany: "Mai Linh",
      busType: "Limousine 9 chỗ",
      departureTime: "07:00",
      date: "Hôm nay",
      duration: "2h 45m",
      price: 150000,
      originalPrice: 200000,
      discount: 25,
      rating: 4.8,
      reviews: 978,
      seatsLeft: 2,
      image:
        "https://images.unsplash.com/photo-1589384267710-a4aae0cbde8c?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Máy lạnh", "Nước uống"],
    },
    {
      id: 6,
      from: "Đà Nẵng",
      to: "Quy Nhơn",
      busCompany: "Phương Trang",
      busType: "Giường nằm 34 chỗ",
      departureTime: "22:00",
      date: "Hôm nay",
      duration: "4h 30m",
      price: 220000,
      originalPrice: 280000,
      discount: 21,
      rating: 4.7,
      reviews: 756,
      seatsLeft: 9,
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Chăn", "Nước"],
    },
    {
      id: 7,
      from: "Huế",
      to: "Nha Trang",
      busCompany: "Thành Bưởi",
      busType: "Limousine 24 giường",
      departureTime: "20:30",
      date: "Hôm nay",
      duration: "8h 15m",
      price: 350000,
      originalPrice: 450000,
      discount: 22,
      rating: 4.6,
      reviews: 543,
      seatsLeft: 6,
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Massage", "Nước uống"],
    },
    {
      id: 8,
      from: "Đà Nẵng",
      to: "Hội An",
      busCompany: "Hải Vân",
      busType: "Ghế ngồi 16 chỗ",
      departureTime: "09:30",
      date: "Hôm nay",
      duration: "45m",
      price: 80000,
      originalPrice: 100000,
      discount: 20,
      rating: 4.5,
      reviews: 432,
      seatsLeft: 7,
      image:
        "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=400&h=300&fit=crop",
      amenities: ["Máy lạnh", "Wifi"],
    },
  ],
  south: [
    {
      id: 9,
      from: "TP.HCM",
      to: "Đà Lạt",
      busCompany: "Phương Trang",
      busType: "Limousine 22 giường",
      departureTime: "23:00",
      date: "Hôm nay",
      duration: "6h 30m",
      price: 280000,
      originalPrice: 350000,
      discount: 20,
      rating: 4.9,
      reviews: 2341,
      seatsLeft: 4,
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Chăn ấm", "Nước suối"],
    },
    {
      id: 10,
      from: "TP.HCM",
      to: "Vũng Tàu",
      busCompany: "Kumho",
      busType: "Limousine VIP 9 chỗ",
      departureTime: "06:30",
      date: "Hôm nay",
      duration: "2h 15m",
      price: 150000,
      originalPrice: 200000,
      discount: 25,
      rating: 4.8,
      reviews: 1876,
      seatsLeft: 1,
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Massage", "Nước uống"],
    },
    {
      id: 11,
      from: "TP.HCM",
      to: "Nha Trang",
      busCompany: "Mai Linh",
      busType: "Giường nằm 40 chỗ",
      departureTime: "18:00",
      date: "Hôm nay",
      duration: "7h 45m",
      price: 320000,
      originalPrice: 400000,
      discount: 20,
      rating: 4.7,
      reviews: 1432,
      seatsLeft: 11,
      image:
        "https://images.unsplash.com/photo-1589384267710-a4aae0cbde8c?w=400&h=300&fit=crop",
      amenities: ["Wifi", "Chăn", "Nước"],
    },
    {
      id: 12,
      from: "TP.HCM",
      to: "Cần Thơ",
      busCompany: "Hoàng Long",
      busType: "Ghế ngồi 45 chỗ",
      departureTime: "07:00",
      date: "Hôm nay",
      duration: "3h 30m",
      price: 140000,
      originalPrice: 180000,
      discount: 22,
      rating: 4.6,
      reviews: 987,
      seatsLeft: 15,
      image:
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&h=300&fit=crop",
      amenities: ["Máy lạnh", "Wifi", "Nước"],
    },
  ],
};

const PopularRoutes = () => {
  const router = useRouter();

  const handleBooking = (trip: any) => {
    const params = new URLSearchParams({
      from: trip.from,
      to: trip.to,
    });
    router.push(`/search-results?${params.toString()}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "đ";
  };

  const renderTripCard = (trip: any) => (
    <Card
      key={trip.id}
      className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary bg-white"
    >
      {/* Discount Badge */}
      {trip.discount > 0 && (
        <div className="absolute top-3 left-3 z-20">
          <Badge className="bg-gradient-to-r from-red-500 to-pink-600 text-white border-0 shadow-lg font-bold">
            -{trip.discount}%
          </Badge>
        </div>
      )}

      {/* Seats Left Badge */}
      <div className="absolute top-3 right-3 z-20">
        <Badge
          className={`border-0 shadow-lg font-semibold ${
            trip.seatsLeft <= 3
              ? "bg-red-500 text-white animate-pulse"
              : trip.seatsLeft <= 5
              ? "bg-orange-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          {trip.seatsLeft <= 5
            ? `🔥 Còn ${trip.seatsLeft} chỗ`
            : `${trip.seatsLeft} chỗ trống`}
        </Badge>
      </div>

      <CardContent className="p-0">
        {/* Bus Image */}
        <div className="relative h-40 overflow-hidden bg-gray-100">
          <Image
            src={trip.image}
            alt={`${trip.from} - ${trip.to}`}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          {/* Date Badge */}
          <div className="absolute bottom-3 left-3">
            <Badge className="bg-white/90 text-gray-800 border-0 shadow-md">
              <Clock className="w-3 h-3 mr-1" />
              {trip.date} - {trip.departureTime}
            </Badge>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {/* Route */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-800">
                {trip.from}
              </div>
            </div>
            <div className="flex items-center gap-1 px-2">
              <div className="h-px w-6 bg-gradient-to-r from-primary to-transparent"></div>
              <Bus className="h-4 w-4 text-primary" />
              <div className="h-px w-6 bg-gradient-to-l from-primary to-transparent"></div>
            </div>
            <div className="flex-1 text-right">
              <div className="text-sm font-semibold text-gray-800">
                {trip.to}
              </div>
            </div>
          </div>

          {/* Bus Company & Type */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="font-medium text-gray-700">
                {trip.busCompany}
              </span>
            </div>
            <span className="text-gray-500">{trip.duration}</span>
          </div>

          <div className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
            {trip.busType}
          </div>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-amber-700">
                {trip.rating}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              ({trip.reviews.toLocaleString()} đánh giá)
            </span>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-1">
            {trip.amenities.map((amenity: string, idx: number) => (
              <Badge
                key={idx}
                variant="outline"
                className="text-xs px-2 py-0 border-gray-300"
              >
                {amenity}
              </Badge>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

          {/* Price & Action */}
          <div className="flex items-center justify-between">
            <div>
              {trip.discount > 0 && (
                <div className="text-xs text-gray-400 line-through">
                  {formatPrice(trip.originalPrice)}
                </div>
              )}
              <div className="text-xl font-bold text-primary">
                {formatPrice(trip.price)}
              </div>
            </div>
            <Button
              onClick={() => handleBooking(trip)}
              className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all"
              size="sm"
            >
              Đặt vé
              <Zap className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section
      id="popular-routes"
      className="py-20 px-4 bg-gradient-to-b from-white to-blue-50"
    >
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <div className="h-1 w-8 bg-primary rounded-full"></div>
            <TrendingUp className="h-6 w-6 text-primary animate-pulse" />
            <div className="h-1 w-8 bg-primary rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Các chuyến xe{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              sắp khởi hành
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Đặt vé nhanh cho các chuyến xe phổ biến 3 miền Bắc - Trung - Nam
          </p>
        </div>

        {/* Tabs by Region */}
        <Tabs defaultValue="north" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-8 h-auto p-1 bg-white border-2 shadow-sm">
            <TabsTrigger
              value="north"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white font-semibold py-3"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Miền Bắc
            </TabsTrigger>
            <TabsTrigger
              value="central"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white font-semibold py-3"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Miền Trung
            </TabsTrigger>
            <TabsTrigger
              value="south"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white font-semibold py-3"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Miền Nam
            </TabsTrigger>
          </TabsList>

          <TabsContent value="north" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingTrips.north.map(renderTripCard)}
            </div>
          </TabsContent>

          <TabsContent value="central" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingTrips.central.map(renderTripCard)}
            </div>
          </TabsContent>

          <TabsContent value="south" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingTrips.south.map(renderTripCard)}
            </div>
          </TabsContent>
        </Tabs>

        {/* Bottom Stats */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-4 bg-white border-2 border-primary/20 rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-gray-700">
                12,450+ vé đã bán hôm nay
              </span>
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-semibold text-gray-700">
                Đặt vé trong 30 giây
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;
