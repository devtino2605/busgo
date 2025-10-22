"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Calendar,
  Star,
  Wifi,
  Wind,
  Coffee,
  Tv,
  Shield,
  CheckCircle,
  Users,
  Phone,
  Mail,
  Navigation,
} from "lucide-react";
import { useState, useMemo, use } from "react";
import dynamic from "next/dynamic";

// Dynamically import components that use browser-only APIs
const BusImageGallery = dynamic(() => import("@/components/BusImageGallery"), {
  ssr: false,
  loading: () => (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="font-bold text-lg mb-4">Hình ảnh xe</h3>
      <div className="w-full h-80 bg-muted animate-pulse rounded-lg"></div>
    </div>
  ),
});

const RouteMap = dynamic(() => import("@/components/RouteMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-muted animate-pulse rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Đang tải bản đồ...</p>
    </div>
  ),
});

interface TripDetailProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function TripDetail({ searchParams }: TripDetailProps) {
  const router = useRouter();

  // ✅ Unwrap searchParams with React.use() for Next.js 15
  const params = use(searchParams);

  // ✅ Get data from unwrapped params
  const busId = (params.busId as string) || "";
  const company = (params.company as string) || "";
  const departureTime = (params.departureTime as string) || "";
  const arrivalTime = (params.arrivalTime as string) || "";
  const duration = (params.duration as string) || "";
  const price = parseInt((params.price as string) || "0");
  const from = (params.from as string) || "";
  const to = (params.to as string) || "";
  const rating = parseFloat((params.rating as string) || "4.8");
  const totalReviews = parseInt((params.totalReviews as string) || "1250");
  const busType = (params.busType as string) || "Ghế ngồi";
  const seatsAvailable = parseInt((params.seatsAvailable as string) || "12");

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeFloor, setActiveFloor] = useState<number>(1);

  // Seat layout configuration (from API)
  const seatLayout = {
    cols: 4,
    rows: 10,
    floors: busType.includes("Giường nằm") ? 2 : 1,
  };

  // Mock data for trip details
  const tripDetails = {
    vehicleNumber: "79A-12345",
    driverName: "Nguyễn Văn A",
    driverPhone: "0912 345 678",
    pickupPoints: [
      {
        name: "Bến xe Mỹ Đình",
        time: "08:00",
        address: "Phạm Hùng, Nam Từ Liêm, Hà Nội",
      },
      {
        name: "Cầu Giấy",
        time: "08:20",
        address: "Đường Láng, Đống Đa, Hà Nội",
      },
    ],
    dropoffPoints: [
      {
        name: "Bến xe Đà Nẵng",
        time: "13:30",
        address: "Điện Biên Phủ, Thanh Khê, Đà Nẵng",
      },
      {
        name: "Trung tâm Đà Nẵng",
        time: "14:00",
        address: "Bạch Đằng, Hải Châu, Đà Nẵng",
      },
    ],
    restStops: [
      {
        name: "Trạm dừng Nghệ An",
        time: "10:30",
        duration: "15 phút",
        coordinates: [18.67, 105.681] as [number, number],
      },
      {
        name: "Trạm dừng Hà Tĩnh",
        time: "11:45",
        duration: "15 phút",
        coordinates: [18.343, 105.905] as [number, number],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800",
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800",
      "https://images.unsplash.com/photo-1558981001-5864b5ccbb75?w=800",
    ],
    policies: [
      "Hành khách cần có mặt trước 15 phút",
      "Miễn phí hủy vé trước 24 giờ",
      "Trẻ em dưới 5 tuổi được miễn phí (không có ghế riêng)",
      "Hành lý tối đa 20kg/người",
      "Không hút thuốc trên xe",
    ],
  };

  const allAmenities = [
    { icon: Wifi, name: "WiFi miễn phí", available: true },
    { icon: Wind, name: "Điều hòa 2 chiều", available: true },
    { icon: Coffee, name: "Nước uống miễn phí", available: true },
    { icon: Tv, name: "TV & Giải trí", available: true },
    { icon: Shield, name: "Bảo hiểm hành khách", available: true },
    { icon: CheckCircle, name: "Khăn ướt, khăn lạnh", available: true },
  ];

  // Generate seats based on seat layout config
  const generateSeats = () => {
    // Generate column labels (A, B, C, D, ...)
    const getColumnLabel = (index: number) => String.fromCharCode(65 + index);
    const columns = Array.from({ length: seatLayout.cols }, (_, i) =>
      getColumnLabel(i)
    );

    const seats: any[] = [];

    if (seatLayout.floors > 1) {
      // Xe giường nằm - có nhiều tầng
      for (let floor = 1; floor <= seatLayout.floors; floor++) {
        for (let row = 1; row <= seatLayout.rows; row++) {
          columns.forEach((col) => {
            seats.push({
              id: `${col}.${floor}.${row}`,
              column: col,
              floor: floor,
              row: row,
              status: Math.random() > 0.7 ? "booked" : "available",
            });
          });
        }
      }
    } else {
      // Xe ghế ngồi - 1 tầng
      for (let row = 1; row <= seatLayout.rows; row++) {
        columns.forEach((col) => {
          seats.push({
            id: `${col}.${row}`,
            column: col,
            row: row,
            status: Math.random() > 0.7 ? "booked" : "available",
          });
        });
      }
    }

    return seats;
  };

  // Sử dụng useMemo để seats chỉ generate 1 lần, không bị random lại mỗi lần re-render
  const seats = useMemo(
    () => generateSeats(),
    [busType, seatLayout.cols, seatLayout.rows, seatLayout.floors]
  );

  const handleSeatClick = (seatId: string) => {
    const seat = seats.find((s) => s.id === seatId);
    if (seat?.status === "booked") return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert("Vui lòng chọn ít nhất 1 ghế");
      return;
    }

    // Pass data via query params for Next.js
    const params = new URLSearchParams({
      busId,
      company,
      departureTime,
      arrivalTime,
      from,
      to,
      price: price.toString(),
      selectedSeats: JSON.stringify(selectedSeats),
      busType,
    });

    router.push(`/passenger-info?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/20">
      <Navbar />

      <main className="flex-1 py-6 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại
          </Button>

          {/* Header */}
          <div className="bg-card rounded-lg border border-border p-6 mb-6 shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-foreground">
                    {company}
                  </h1>
                  <Badge variant="outline">{busType}</Badge>
                  <div className="flex items-center gap-1 bg-yellow-50  px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-sm">{rating}</span>
                    <span className="text-xs text-muted-foreground">
                      ({totalReviews})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {from} → {to}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {seatsAvailable} chỗ trống
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  {price?.toLocaleString()}đ
                </div>
                <div className="text-xs text-muted-foreground">
                  / hành khách
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Side - Details */}
            <div className="lg:col-span-2">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                  <TabsTrigger value="route">Lộ trình</TabsTrigger>
                  <TabsTrigger value="amenities">Tiện nghi</TabsTrigger>
                  <TabsTrigger value="policies">Chính sách</TabsTrigger>
                </TabsList>

                {/* Tổng quan */}
                <TabsContent value="overview" className="space-y-4">
                  {/* Journey Timeline */}
                  <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Thông tin hành trình
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="text-center min-w-[80px]">
                          <div className="text-2xl font-bold">
                            {departureTime}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Khởi hành
                          </div>
                        </div>
                        <div className="flex-1 relative">
                          <div className="h-px bg-border w-full"></div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2">
                            <Clock className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                        <div className="text-center min-w-[80px]">
                          <div className="text-2xl font-bold">
                            {arrivalTime}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Đến nơi
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">
                            Điểm đi
                          </div>
                          <div className="font-medium">{from}</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">
                            Điểm đến
                          </div>
                          <div className="font-medium">{to}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Images Gallery */}
                  <BusImageGallery images={tripDetails.images} />

                  {/* Vehicle Info */}
                  <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="font-bold text-lg mb-4">Thông tin xe</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          Biển số xe
                        </div>
                        <div className="font-medium">
                          {tripDetails.vehicleNumber}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          Tài xế
                        </div>
                        <div className="font-medium">
                          {tripDetails.driverName}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          Số điện thoại
                        </div>
                        <div className="font-medium flex items-center gap-2">
                          <Phone className="w-3 h-3" />
                          {tripDetails.driverPhone}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          Email hỗ trợ
                        </div>
                        <div className="font-medium flex items-center gap-2">
                          <Mail className="w-3 h-3" />
                          support@busgo.vn
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Lộ trình */}
                <TabsContent value="route" className="space-y-4">
                  <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <Navigation className="w-5 h-5 text-primary" />
                      Bản đồ hành trình
                    </h3>

                    {/* Interactive Map */}
                    <div className="mb-6 h-[400px]">
                      <RouteMap
                        from={from || "Hà Nội"}
                        to={to || "Đà Nẵng"}
                        pickupPoints={tripDetails.pickupPoints}
                        dropoffPoints={tripDetails.dropoffPoints}
                        restStops={tripDetails.restStops}
                      />
                    </div>

                    {/* Pickup Points */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        Điểm đón ({tripDetails.pickupPoints.length})
                      </h4>
                      <div className="space-y-3">
                        {tripDetails.pickupPoints.map((point, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 pl-4 border-l-2 border-green-500"
                          >
                            <div className="text-sm">
                              <div className="font-medium">{point.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {point.address}
                              </div>
                              <div className="text-xs text-primary font-medium mt-1">
                                {point.time}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Rest Stops */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        Điểm dừng nghỉ ({tripDetails.restStops.length})
                      </h4>
                      <div className="space-y-3">
                        {tripDetails.restStops.map((stop, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 pl-4 border-l-2 border-orange-500"
                          >
                            <div className="text-sm">
                              <div className="font-medium">{stop.name}</div>
                              <div className="text-xs text-muted-foreground">
                                Dừng: {stop.duration}
                              </div>
                              <div className="text-xs text-primary font-medium mt-1">
                                {stop.time}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Dropoff Points */}
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        Điểm trả ({tripDetails.dropoffPoints.length})
                      </h4>
                      <div className="space-y-3">
                        {tripDetails.dropoffPoints.map((point, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 pl-4 border-l-2 border-red-500"
                          >
                            <div className="text-sm">
                              <div className="font-medium">{point.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {point.address}
                              </div>
                              <div className="text-xs text-primary font-medium mt-1">
                                {point.time}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Tiện nghi */}
                <TabsContent value="amenities">
                  <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="font-bold text-lg mb-4">
                      Tiện nghi trên xe
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {allAmenities.map((amenity, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-3 p-4 rounded-lg border ${
                            amenity.available
                              ? "border-green-200 bg-green-50 "
                              : "border-border bg-muted opacity-50"
                          }`}
                        >
                          <amenity.icon
                            className={`w-6 h-6 ${
                              amenity.available
                                ? "text-green-600"
                                : "text-muted-foreground"
                            }`}
                          />
                          <div className="flex-1">
                            <div className="font-medium text-sm">
                              {amenity.name}
                            </div>
                            {amenity.available && (
                              <div className="text-xs text-green-600">
                                Có sẵn
                              </div>
                            )}
                          </div>
                          {amenity.available && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Chính sách */}
                <TabsContent value="policies">
                  <div className="bg-card rounded-lg border border-border p-6">
                    <h3 className="font-bold text-lg mb-4">
                      Chính sách & Quy định
                    </h3>
                    <div className="space-y-3">
                      {tripDetails.policies.map((policy, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-foreground">{policy}</p>
                        </div>
                      ))}
                    </div>

                    <Separator className="my-6" />

                    <div className="bg-yellow-50 border border-yellow-200  rounded-lg p-4">
                      <h4 className="font-semibold mb-2 text-yellow-800 ">
                        ⚠️ Lưu ý quan trọng
                      </h4>
                      <ul className="text-sm space-y-1  text-yellow-200">
                        <li>• Vui lòng có mặt trước giờ xe chạy 15 phút</li>
                        <li>
                          • Giữ vé và giấy tờ tùy thân trong suốt hành trình
                        </li>
                        <li>• Liên hệ hotline nếu cần hỗ trợ: 1900 xxxx</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Side - Seat Selection */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-6 sticky top-4">
                <h3 className="font-bold text-lg mb-4">Chọn ghế</h3>

                {/* Seat Map */}
                <div className="mb-4">
                  {busType.includes("Giường nằm") ? (
                    <div className="space-y-4">
                      {/* Floor Tabs */}
                      <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                        <button
                          onClick={() => setActiveFloor(1)}
                          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                            activeFloor === 1
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          🛏️ Tầng 1
                        </button>
                        <button
                          onClick={() => setActiveFloor(2)}
                          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                            activeFloor === 2
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          🛏️ Tầng 2
                        </button>
                      </div>

                      {/* Seat Grid - Matrix Layout - Dynamic */}
                      <div className="space-y-2">
                        {Array.from(
                          { length: seatLayout.rows },
                          (_, rowIndex) => {
                            const columns = Array.from(
                              { length: seatLayout.cols },
                              (_, i) => String.fromCharCode(65 + i)
                            );

                            return (
                              <div
                                key={rowIndex}
                                className={`grid gap-2`}
                                style={{
                                  gridTemplateColumns: `repeat(${seatLayout.cols}, minmax(0, 1fr))`,
                                }}
                              >
                                {columns.map((col) => {
                                  const seatId = `${col}.${activeFloor}.${
                                    rowIndex + 1
                                  }`;
                                  const seat = seats.find(
                                    (s: any) => s.id === seatId
                                  );
                                  const isBooked = seat?.status === "booked";
                                  const isSelected =
                                    selectedSeats.includes(seatId);

                                  return (
                                    <button
                                      key={seatId}
                                      onClick={() => handleSeatClick(seatId)}
                                      disabled={isBooked}
                                      className={`relative aspect-[3/2] text-[10px] font-medium rounded-lg border-2 transition-all flex flex-col items-center justify-center ${
                                        isBooked
                                          ? "bg-gray-200  border-gray-300 cursor-not-allowed text-gray-400 "
                                          : isSelected
                                          ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                                          : "bg-card border-border hover:border-primary hover:shadow-sm"
                                      }`}
                                    >
                                      <span className="text-lg mb-0.5">🛏️</span>
                                      <span className="font-semibold">
                                        {seatId}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            );
                          }
                        )}
                      </div>

                      {/* Floor Info */}
                      <div className="text-center text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                        Đang xem: Tầng {activeFloor} - Tổng{" "}
                        {seatLayout.cols * seatLayout.rows * seatLayout.floors}{" "}
                        giường ({seatLayout.floors} tầng)
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {/* Ghế ngồi - Dynamic Layout */}
                      {Array.from(
                        { length: seatLayout.rows },
                        (_, rowIndex) => {
                          const columns = Array.from(
                            { length: seatLayout.cols },
                            (_, i) => String.fromCharCode(65 + i)
                          );

                          return (
                            <div
                              key={rowIndex}
                              className="grid gap-2"
                              style={{
                                gridTemplateColumns: `repeat(${seatLayout.cols}, minmax(0, 1fr))`,
                              }}
                            >
                              {columns.map((col) => {
                                const seatId = `${col}.${rowIndex + 1}`;
                                const seat = seats.filter(
                                  (s: any) => s.id === seatId
                                );
                                const isBooked = seat?.[0]?.status === "booked";
                                const isSelected =
                                  selectedSeats.includes(seatId);

                                return (
                                  <button
                                    key={seatId}
                                    onClick={() => handleSeatClick(seatId)}
                                    disabled={isBooked}
                                    className={`relative aspect-square text-[10px] font-medium rounded-lg border-2 transition-all flex flex-col items-center justify-center ${
                                      isBooked
                                        ? "bg-gray-200 dark:bg-gray-800 border-gray-300 dark:border-gray-700 cursor-not-allowed text-gray-400 dark:text-gray-600"
                                        : isSelected
                                        ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                                        : "bg-card border-border hover:border-primary hover:shadow-sm"
                                    }`}
                                  >
                                    <span className="text-base mb-0.5">💺</span>
                                    <span className="font-semibold">
                                      {seatId}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          );
                        }
                      )}
                    </div>
                  )}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 text-xs mb-4">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-white border-2 border-border rounded"></div>
                    <span>Trống</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-primary rounded"></div>
                    <span>Đang chọn</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    <span>Đã đặt</span>
                  </div>
                </div>

                <Separator className="my-4" />

                {/* Selected Summary */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Ghế đã chọn:</span>
                    <span className="font-medium">
                      {selectedSeats.length > 0
                        ? selectedSeats.sort().join(", ")
                        : "Chưa chọn"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Số lượng:</span>
                    <span className="font-medium">
                      {selectedSeats.length} ghế
                    </span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Tổng tiền:</span>
                    <span className="font-bold text-primary">
                      {(selectedSeats.length * (price || 0)).toLocaleString()}đ
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleContinue}
                  className="w-full"
                  size="lg"
                  disabled={selectedSeats.length === 0}
                >
                  Tiếp tục
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
