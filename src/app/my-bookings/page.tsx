"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Calendar,
  Clock,
  Users,
  Download,
  Eye,
  X,
  ArrowRight,
  Ticket,
  Phone,
  Mail,
  CreditCard,
  Filter,
  Search,
  User,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

const MyBookings = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Mock booking data - realistic examples
  const bookings = [
    {
      bookingCode: "BG7K9M2N4P",
      company: "Phương Trang FUTA Bus Lines",
      busType: "Giường nằm VIP 40 chỗ",
      from: "Sài Gòn",
      to: "Đà Lạt",
      date: "2025-10-20",
      departureTime: "22:00",
      arrivalTime: "05:00",
      duration: "7h 00m",
      seats: ["A1", "A2"],
      passengerName: "Nguyễn Văn A",
      passengerPhone: "0901234567",
      passengerEmail: "nguyenvana@gmail.com",
      status: "confirmed",
      totalPrice: 450000,
      paymentMethod: "MoMo",
      bookingDate: "2025-10-10",
    },
    {
      bookingCode: "BG3M5P7Q9R",
      company: "Mai Linh Express",
      busType: "Limousine 24 chỗ",
      from: "Hà Nội",
      to: "Hải Phòng",
      date: "2025-10-18",
      departureTime: "14:30",
      arrivalTime: "17:00",
      duration: "2h 30m",
      seats: ["L5"],
      passengerName: "Trần Thị B",
      passengerPhone: "0912345678",
      passengerEmail: "tranthib@gmail.com",
      status: "upcoming",
      totalPrice: 180000,
      paymentMethod: "VNPay",
      bookingDate: "2025-10-08",
    },
    {
      bookingCode: "BG1A4C6E8H",
      company: "Hoàng Long",
      busType: "Ghế ngồi 45 chỗ",
      from: "Hà Nội",
      to: "Sapa",
      date: "2025-09-25",
      departureTime: "21:00",
      arrivalTime: "06:00",
      duration: "9h 00m",
      seats: ["B12", "B13"],
      passengerName: "Lê Văn C",
      passengerPhone: "0923456789",
      passengerEmail: "levanc@gmail.com",
      status: "completed",
      totalPrice: 380000,
      paymentMethod: "ZaloPay",
      bookingDate: "2025-09-15",
    },
    {
      bookingCode: "BG2B5D7F9J",
      company: "Thành Bưởi",
      busType: "Giường nằm 36 chỗ",
      from: "Đà Nẵng",
      to: "Nha Trang",
      date: "2025-08-10",
      departureTime: "08:00",
      arrivalTime: "18:30",
      duration: "10h 30m",
      seats: ["C7"],
      passengerName: "Phạm Thị D",
      passengerPhone: "0934567890",
      passengerEmail: "phamthid@gmail.com",
      status: "cancelled",
      totalPrice: 420000,
      paymentMethod: "Banking",
      bookingDate: "2025-08-01",
    },
  ];

  // Status configuration
  const statusConfig = {
    confirmed: {
      label: "Đã xác nhận",
      color: "bg-blue-100 text-blue-700",
      icon: "✓",
    },
    upcoming: {
      label: "Sắp khởi hành",
      color: "bg-green-100 text-green-700",
      icon: "🚌",
    },
    completed: {
      label: "Đã hoàn thành",
      color: "bg-gray-100 text-gray-700",
      icon: "✔",
    },
    cancelled: {
      label: "Đã hủy",
      color: "bg-red-100 text-red-700",
      icon: "✕",
    },
  };

  // Filter bookings based on tab
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.bookingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.company.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === "all") return matchesSearch;
    return matchesSearch && booking.status === activeTab;
  });

  // Count bookings by status
  const counts = {
    all: bookings.length,
    upcoming: bookings.filter((b) => b.status === "upcoming").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  // Handle view details
  const handleViewDetails = (booking: any) => {
    setSelectedBooking(booking);
    setIsDetailModalOpen(true);
  };

  // Handle download ticket
  const handleDownloadTicket = (booking: any) => {
    alert(`Đang tải vé ${booking.bookingCode}...`);
  };

  // Handle cancel booking
  const handleCancelBooking = (booking: any) => {
    if (confirm(`Bạn có chắc muốn hủy vé ${booking.bookingCode}?`)) {
      alert("Yêu cầu hủy vé đã được gửi!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 py-6 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Header Section */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              🎫 Vé của tôi
            </h1>
            <p className="text-muted-foreground">
              Quản lý và theo dõi các chuyến đi của bạn
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-border p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Tìm theo mã đặt vé, tuyến đường, nhà xe..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
              <Button variant="outline" className="gap-2 h-11">
                <Filter className="h-4 w-4" />
                Bộ lọc
              </Button>
            </div>
          </div>

          {/* Tabs Filter */}
          <Tabs
            defaultValue="all"
            className="mb-6"
            onValueChange={setActiveTab}
          >
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2 bg-transparent">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Tất cả ({counts.all})
              </TabsTrigger>
              <TabsTrigger
                value="upcoming"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Sắp đi ({counts.upcoming})
              </TabsTrigger>
              <TabsTrigger
                value="confirmed"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Đã xác nhận ({counts.confirmed})
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Hoàn thành ({counts.completed})
              </TabsTrigger>
              <TabsTrigger
                value="cancelled"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Đã hủy ({counts.cancelled})
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Bookings List - Compact Table Layout */}
          {filteredBookings.length > 0 ? (
            <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
              {/* Table Header - Desktop Only */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-4 bg-gray-50 px-6 py-3 border-b border-border text-sm font-semibold text-muted-foreground">
                <div className="col-span-2">Mã đặt vé</div>
                <div className="col-span-3">Tuyến đường</div>
                <div className="col-span-2">Ngày giờ</div>
                <div className="col-span-2">Thông tin</div>
                <div className="col-span-2">Giá</div>
                <div className="col-span-1 text-center">Thao tác</div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-border">
                {filteredBookings.map((booking) => (
                  <div
                    key={booking.bookingCode}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 px-4 lg:px-6 py-4 hover:bg-gray-50 transition-colors"
                  >
                    {/* Booking Code */}
                    <div className="col-span-1 lg:col-span-2">
                      <p className="text-xs text-muted-foreground mb-1 lg:hidden">
                        Mã đặt vé
                      </p>
                      <div className="flex items-center gap-2">
                        <Ticket className="h-4 w-4 text-primary flex-shrink-0" />
                        <p className="font-mono font-semibold text-sm text-primary">
                          {booking.bookingCode}
                        </p>
                      </div>
                      <Badge
                        className={`${
                          statusConfig[
                            booking.status as keyof typeof statusConfig
                          ].color
                        } px-2 py-1 text-xs w-fit mt-2 lg:hidden`}
                      >
                        {
                          statusConfig[
                            booking.status as keyof typeof statusConfig
                          ].icon
                        }{" "}
                        {
                          statusConfig[
                            booking.status as keyof typeof statusConfig
                          ].label
                        }
                      </Badge>
                    </div>

                    {/* Route */}
                    <div className="col-span-1 lg:col-span-3">
                      <p className="text-xs text-muted-foreground mb-1 lg:hidden">
                        Tuyến đường
                      </p>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">
                          {booking.from}
                        </span>
                        <ArrowRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="font-semibold text-sm">
                          {booking.to}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {booking.company}
                      </p>
                    </div>

                    {/* Date & Time */}
                    <div className="col-span-1 lg:col-span-2">
                      <p className="text-xs text-muted-foreground mb-1 lg:hidden">
                        Ngày giờ
                      </p>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium">
                          {new Date(booking.date).toLocaleDateString("vi-VN", {
                            day: "2-digit",
                            month: "2-digit",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">
                          {booking.departureTime}
                        </span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="col-span-1 lg:col-span-2">
                      <p className="text-xs text-muted-foreground mb-1 lg:hidden">
                        Thông tin
                      </p>
                      <div className="flex items-center gap-2">
                        <Ticket className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">
                          Ghế {booking.seats.join(", ")}
                        </span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-1 lg:col-span-2">
                      <p className="text-xs text-muted-foreground mb-1 lg:hidden">
                        Tổng tiền
                      </p>
                      <p className="font-bold text-primary">
                        {booking.totalPrice.toLocaleString("vi-VN")} ₫
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.paymentMethod}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="col-span-1 lg:col-span-1 flex lg:justify-center gap-2 mt-2 lg:mt-0">
                      {/* Desktop Actions */}
                      <div className="hidden lg:flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => handleViewDetails(booking)}
                          title="Chi tiết"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => handleDownloadTicket(booking)}
                          title="Tải vé"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        {booking.status === "upcoming" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleCancelBooking(booking)}
                            title="Hủy vé"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>

                      {/* Mobile Actions */}
                      <div className="flex lg:hidden gap-2 w-full">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1 text-xs h-8 flex-1"
                          onClick={() => handleViewDetails(booking)}
                        >
                          <Eye className="h-3 w-3" />
                          Chi tiết
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1 text-xs h-8"
                          onClick={() => handleDownloadTicket(booking)}
                        >
                          <Download className="h-3 w-3" />
                        </Button>
                        {booking.status === "upcoming" && (
                          <Button
                            variant="destructive"
                            size="sm"
                            className="gap-1 text-xs h-8"
                            onClick={() => handleCancelBooking(booking)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl border border-border shadow-sm">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                <Ticket className="h-10 w-10 text-muted-foreground" />
              </div>
              <p className="text-lg font-semibold text-foreground mb-2">
                Không tìm thấy vé nào
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                {searchQuery
                  ? "Thử tìm kiếm với từ khóa khác"
                  : "Lịch sử đặt vé của bạn sẽ hiển thị ở đây"}
              </p>
              <Button className="gap-2">
                <Search className="h-4 w-4" />
                Tìm chuyến xe
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Detail Modal */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedBooking && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <Ticket className="h-6 w-6 text-primary" />
                  Chi tiết đặt vé
                </DialogTitle>
                <DialogDescription>
                  Thông tin chi tiết về chuyến đi của bạn
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Booking Code Section */}
                <div className="bg-gradient-to-r from-primary via-accent to-primary p-6 rounded-xl text-white">
                  <p className="text-sm opacity-80 mb-2">Mã đặt vé</p>
                  <p className="text-3xl font-bold tracking-wider font-mono">
                    {selectedBooking.bookingCode}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge
                      className={`${
                        statusConfig[
                          selectedBooking.status as keyof typeof statusConfig
                        ].color
                      }`}
                    >
                      {
                        statusConfig[
                          selectedBooking.status as keyof typeof statusConfig
                        ].icon
                      }{" "}
                      {
                        statusConfig[
                          selectedBooking.status as keyof typeof statusConfig
                        ].label
                      }
                    </Badge>
                  </div>
                </div>

                {/* Trip Information */}
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Thông tin chuyến đi
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-foreground mb-2">
                          {selectedBooking.departureTime}
                        </p>
                        <p className="text-lg font-semibold text-primary">
                          {selectedBooking.from}
                        </p>
                      </div>

                      <div className="flex flex-col items-center px-8">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <Clock className="h-4 w-4" />
                          {selectedBooking.duration}
                        </div>
                        <div className="w-32 relative">
                          <div className="border-t-2 border-dashed border-muted-foreground/30 w-full"></div>
                          <ArrowRight className="h-6 w-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-50" />
                        </div>
                      </div>

                      <div className="text-center">
                        <p className="text-3xl font-bold text-foreground mb-2">
                          {selectedBooking.arrivalTime}
                        </p>
                        <p className="text-lg font-semibold text-primary">
                          {selectedBooking.to}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {new Date(selectedBooking.date).toLocaleDateString(
                          "vi-VN",
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Bus Information */}
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Thông tin xe
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">
                        Nhà xe
                      </p>
                      <p className="font-semibold text-foreground">
                        {selectedBooking.company}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">
                        Loại xe
                      </p>
                      <p className="font-semibold text-foreground">
                        {selectedBooking.busType}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">
                        Số ghế
                      </p>
                      <p className="font-semibold text-foreground">
                        {selectedBooking.seats.join(", ")}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-1">
                        Số lượng ghế
                      </p>
                      <p className="font-semibold text-foreground">
                        {selectedBooking.seats.length} ghế
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passenger Information */}
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Thông tin hành khách
                  </h3>
                  <div className="bg-blue-50/50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-lg">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Họ tên</p>
                        <p className="font-semibold">
                          {selectedBooking.passengerName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-lg">
                        <Phone className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Số điện thoại
                        </p>
                        <p className="font-semibold">
                          {selectedBooking.passengerPhone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-lg">
                        <Mail className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="font-semibold">
                          {selectedBooking.passengerEmail}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Payment Information */}
                <div>
                  <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Thông tin thanh toán
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">
                        Phương thức thanh toán
                      </span>
                      <span className="font-semibold">
                        {selectedBooking.paymentMethod}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Ngày đặt vé</span>
                      <span className="font-semibold">
                        {new Date(
                          selectedBooking.bookingDate
                        ).toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-semibold">Tổng tiền</span>
                      <span className="font-bold text-primary text-2xl">
                        {selectedBooking.totalPrice.toLocaleString("vi-VN")} ₫
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    className="flex-1 gap-2"
                    onClick={() => handleDownloadTicket(selectedBooking)}
                  >
                    <Download className="h-4 w-4" />
                    Tải vé
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 gap-2"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        selectedBooking.bookingCode
                      );
                      alert("Đã sao chép mã đặt vé!");
                    }}
                  >
                    <Ticket className="h-4 w-4" />
                    Sao chép mã
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default MyBookings;
