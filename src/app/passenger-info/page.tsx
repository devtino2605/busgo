"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  Sparkles,
  ChevronDown,
  Info,
} from "lucide-react";

interface PassengerInfoProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function PassengerInfo({ searchParams }: PassengerInfoProps) {
  const router = useRouter();

  // ✅ Unwrap searchParams with React.use() for Next.js 15
  const params = use(searchParams);

  // ✅ Get data from unwrapped params
  const company = (params.company as string) || "";
  const departureTime = (params.departureTime as string) || "";
  const arrivalTime = (params.arrivalTime as string) || "";
  const duration = (params.duration as string) || "";
  const price = parseInt((params.price as string) || "0");
  const from = (params.from as string) || "";
  const to = (params.to as string) || "";
  const selectedSeatsStr = (params.selectedSeats as string) || "[]";
  const selectedSeats = JSON.parse(selectedSeatsStr);
  const busType = (params.busType as string) || "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  // ✅ State cho mã giảm giá
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discount: number;
    type: "percent" | "fixed";
  } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  // Mock database mã giảm giá
  const promoCodes = {
    SUMMER2024: {
      discount: 50000,
      type: "fixed" as const,
      description: "Giảm 50,000đ",
    },
    WELCOME10: {
      discount: 10,
      type: "percent" as const,
      description: "Giảm 10%",
    },
    FLASH20: {
      discount: 20,
      type: "percent" as const,
      description: "Giảm 20%",
    },
    NEWYEAR: {
      discount: 100000,
      type: "fixed" as const,
      description: "Giảm 100,000đ",
    },
  };

  // ⭐ State cho điểm tích lũy (Loyalty Points)
  const [userPoints, setUserPoints] = useState(1500); // Mock: user có 1500 điểm
  const [selectedPointsOption, setSelectedPointsOption] = useState<number>(0);
  const [customPoints, setCustomPoints] = useState<string>(""); // Field nhập tùy chỉnh
  const [pointsError, setPointsError] = useState("");

  // 🎯 State cho UI collapse
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(false);

  // 💳 State cho phương thức thanh toán
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<string>("");

  // Danh sách phương thức thanh toán
  const paymentMethods = [
    {
      id: "momo",
      name: "Ví MoMo",
      icon: "💸",
      description: "Thanh toán qua ví điện tử MoMo",
      color: "bg-pink-50 border-pink-200 hover:border-pink-400",
      selectedColor: "border-pink-500 bg-pink-100",
    },
    {
      id: "zalopay",
      name: "ZaloPay",
      icon: "💰",
      description: "Thanh toán qua ví ZaloPay",
      color: "bg-blue-50 border-blue-200 hover:border-blue-400",
      selectedColor: "border-blue-500 bg-blue-100",
    },
    {
      id: "vnpay",
      name: "VNPay",
      icon: "💳",
      description: "Thanh toán qua cổng VNPay",
      color: "bg-red-50 border-red-200 hover:border-red-400",
      selectedColor: "border-red-500 bg-red-100",
    },
    {
      id: "banking",
      name: "Chuyển khoản",
      icon: "🏦",
      description: "Chuyển khoản ngân hàng",
      color: "bg-green-50 border-green-200 hover:border-green-400",
      selectedColor: "border-green-500 bg-green-100",
    },
    {
      id: "card",
      name: "Thẻ ATM/Visa",
      icon: "💳",
      description: "Thanh toán bằng thẻ ATM hoặc Visa/Master",
      color: "bg-purple-50 border-purple-200 hover:border-purple-400",
      selectedColor: "border-purple-500 bg-purple-100",
    },
  ];

  // Tỷ lệ quy đổi: 100 điểm = 10,000đ
  const pointsToVND = (points: number) => points * 100;
  // Xử lý khi nhập điểm tùy chỉnh
  const handleCustomPointsChange = (value: string) => {
    setCustomPoints(value);
    setPointsError("");

    const points = parseInt(value);
    if (value && !isNaN(points)) {
      if (points < 0) {
        setPointsError("Số điểm phải lớn hơn 0");
      } else if (points > userPoints) {
        setPointsError(`Bạn chỉ có ${userPoints.toLocaleString()} điểm`);
      } else if (points % 100 !== 0) {
        setPointsError("Số điểm phải là bội số của 100");
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Xử lý áp dụng mã giảm giá
  const handleApplyPromo = () => {
    setIsApplyingPromo(true);
    setPromoError("");

    // Simulate API call
    setTimeout(() => {
      const upperCode = promoCode.trim().toUpperCase();
      const promo = promoCodes[upperCode as keyof typeof promoCodes];

      if (promo) {
        setAppliedPromo({
          code: upperCode,
          discount: promo.discount,
          type: promo.type,
        });
        setPromoError("");
      } else {
        setPromoError("Mã giảm giá không hợp lệ hoặc đã hết hạn");
        setAppliedPromo(null);
      }
      setIsApplyingPromo(false);
    }, 500);
  };

  // ✅ Xóa mã giảm giá
  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
    setPromoError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate payment method
    if (!selectedPaymentMethod) {
      alert("Vui lòng chọn phương thức thanh toán");
      return;
    }

    // Generate a random booking code
    const bookingCode = `BG${Math.random()
      .toString(36)
      .substr(2, 9)
      .toUpperCase()}`;

    // Navigate to confirmation with query params
    const params = new URLSearchParams({
      bookingCode,
      company,
      departureTime,
      arrivalTime,
      duration: duration || "",
      from,
      to,
      selectedSeats: JSON.stringify(selectedSeats),
      totalPrice: totalPrice.toString(),
      passengerName: formData.fullName,
      passengerEmail: formData.email,
      passengerPhone: formData.phone,
      busType,
      paymentMethod: selectedPaymentMethod,
      promoCode: appliedPromo?.code || "",
      promoDiscount: promoDiscount.toString(),
      pointsUsed: actualPointsUsed.toString(),
      pointsDiscount: pointsDiscount.toString(),
    });

    router.push(`/confirmation?${params.toString()}`);
  };

  // ✅ Tính toán giá
  const subtotal = price * selectedSeats?.length || 0;

  // Tính giảm giá từ mã
  const promoDiscount = appliedPromo
    ? appliedPromo.type === "fixed"
      ? appliedPromo.discount
      : Math.floor((subtotal * appliedPromo.discount) / 100)
    : 0;

  // ⭐ Tính giảm giá từ điểm
  const pointsDiscount = (() => {
    // Custom points
    const points = parseInt(customPoints);
    if (
      !isNaN(points) &&
      points >= 0 &&
      points <= userPoints &&
      points % 100 === 0
    ) {
      return pointsToVND(points);
    }

    return 0;
  })();

  // Số điểm thực tế sẽ sử dụng
  const actualPointsUsed =
    selectedPointsOption === -1
      ? parseInt(customPoints) || 0
      : selectedPointsOption;

  // ⭐ Tổng giảm giá
  const totalDiscount = promoDiscount + pointsDiscount;

  const totalPrice = Math.max(0, subtotal - totalDiscount); // Không để âm

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />

      <main className="flex-1 py-6 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4"
            size="sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại
          </Button>

          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Hoàn tất đặt vé
            </h1>
            <p className="text-muted-foreground">
              Vui lòng điền thông tin để hoàn tất đặt vé
            </p>
          </div>

          {/* Card-based Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left Column - Trip Info + Passenger Form */}
            <div className="lg:col-span-2 space-y-4">
              {/* 🎫 Trip Information Card */}
              <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-accent p-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    🚌 Thông tin chuyến đi
                  </h2>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Nhà xe
                      </p>
                      <p className="font-semibold text-foreground">{company}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Loại xe
                      </p>
                      <p className="font-semibold text-foreground">{busType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Tuyến đường
                      </p>
                      <p className="font-semibold text-foreground">
                        {from} → {to}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Giờ khởi hành
                      </p>
                      <p className="font-semibold text-foreground">
                        {departureTime}
                      </p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-muted-foreground mb-1">
                        Ghế đã chọn
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedSeats?.sort().map((seat: string) => (
                          <span
                            key={seat}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold"
                          >
                            {seat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 👤 Passenger Information Card */}
              <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="border-b border-border p-4">
                  <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    👤 Thông tin hành khách
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Vé sẽ được gửi qua email của bạn
                  </p>
                </div>
                <div className="p-5">
                  <form
                    id="passenger-form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-sm font-medium">
                        Họ và tên *
                      </Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        placeholder="Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="h-11"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="email@example.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="h-11"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">
                          Số điện thoại *
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="0912 345 678"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="h-11"
                        />
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* 🎁 Promotions Card */}
              <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="border-b border-border p-4">
                  <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    🎁 Ưu đãi & Điểm thưởng
                  </h2>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Promo Code */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Gift className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-foreground">
                          Mã giảm giá
                        </h3>
                      </div>

                      {!appliedPromo ? (
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <Input
                              placeholder="Nhập mã giảm giá"
                              value={promoCode}
                              onChange={(e) =>
                                setPromoCode(e.target.value.toUpperCase())
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleApplyPromo();
                                }
                              }}
                              className="flex-1 uppercase h-11"
                              disabled={isApplyingPromo}
                            />
                            <Button
                              type="button"
                              onClick={handleApplyPromo}
                              disabled={!promoCode.trim() || isApplyingPromo}
                              className="px-6"
                            >
                              {isApplyingPromo ? "..." : "Áp dụng"}
                            </Button>
                          </div>

                          {promoError && (
                            <p className="text-xs text-destructive">
                              ❌ {promoError}
                            </p>
                          )}

                          <div className="flex flex-wrap gap-2 pt-2">
                            <p className="text-xs text-muted-foreground w-full">
                              Mã khả dụng:
                            </p>
                            {Object.entries(promoCodes).map(([code, info]) => (
                              <button
                                key={code}
                                onClick={() => setPromoCode(code)}
                                className="px-3 py-1.5 bg-primary/5 border border-primary/20 rounded-lg hover:bg-primary/10 transition-colors"
                              >
                                <p className="text-xs font-mono font-bold text-primary">
                                  {code}
                                </p>
                                <p className="text-[10px] text-muted-foreground">
                                  {info.description}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">✓</span>
                              <div>
                                <p className="text-sm font-bold text-green-700 font-mono">
                                  {appliedPromo.code}
                                </p>
                                <p className="text-xs text-green-600">
                                  Đã áp dụng thành công
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={handleRemovePromo}
                              className="text-sm text-muted-foreground hover:text-destructive transition-colors font-semibold"
                            >
                              Xóa
                            </button>
                          </div>
                          <div className="pt-2 border-t border-green-200">
                            <p className="text-sm font-bold text-green-600">
                              Giảm giá: {promoDiscount.toLocaleString()}đ
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Loyalty Points */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-amber-500" />
                          <h3 className="font-semibold text-foreground">
                            Điểm thưởng
                          </h3>
                        </div>
                        <span className="text-sm font-bold text-amber-600">
                          {userPoints.toLocaleString()} điểm
                        </span>
                      </div>

                      <div className="p-4 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border border-amber-200 rounded-lg">
                        <div className="text-center mb-3">
                          <p className="text-xs text-muted-foreground mb-1">
                            Điểm khả dụng
                          </p>
                          <p className="text-3xl font-bold text-amber-600">
                            {userPoints.toLocaleString()}
                          </p>
                          <p className="text-xs text-amber-600 mt-1">
                            ≈ {pointsToVND(userPoints).toLocaleString()}đ giảm
                            giá
                          </p>
                        </div>

                        <Input
                          type="number"
                          placeholder="Nhập số điểm muốn sử dụng (bội số của 100)"
                          value={customPoints}
                          onChange={(e) =>
                            handleCustomPointsChange(e.target.value)
                          }
                          min="0"
                          max={userPoints}
                          step="100"
                          className="h-11"
                        />

                        {pointsError && (
                          <p className="text-xs text-destructive mt-2">
                            ❌ {pointsError}
                          </p>
                        )}

                        {customPoints && !pointsError && (
                          <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded">
                            <p className="text-xs text-green-600 font-semibold">
                              ✓ Giảm giá:{" "}
                              {pointsToVND(
                                parseInt(customPoints) || 0
                              ).toLocaleString()}
                              đ
                            </p>
                          </div>
                        )}

                        {actualPointsUsed > 0 && !pointsError && (
                          <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-600">
                            <Info className="inline h-3 w-3 mr-1" />
                            Sẽ dùng {actualPointsUsed.toLocaleString()} điểm •
                            Còn lại{" "}
                            {(userPoints - actualPointsUsed).toLocaleString()}{" "}
                            điểm
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 💳 Payment Method Card */}
              <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="border-b border-border p-4">
                  <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    💳 Phương thức thanh toán
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Chọn phương thức thanh toán phù hợp với bạn
                  </p>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setSelectedPaymentMethod(method.id)}
                        className={`p-4 border-2 rounded-xl transition-all duration-200 text-left ${
                          selectedPaymentMethod === method.id
                            ? method.selectedColor
                            : method.color
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-3xl">{method.icon}</span>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-bold text-foreground">
                                {method.name}
                              </h3>
                              {selectedPaymentMethod === method.id && (
                                <span className="text-green-600 text-lg">
                                  ✓
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {method.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {!selectedPaymentMethod && (
                    <p className="text-xs text-amber-600 mt-3 p-2 bg-amber-50 border border-amber-200 rounded flex items-center gap-2">
                      <Info className="h-3 w-3" />
                      Vui lòng chọn phương thức thanh toán để tiếp tục
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Price Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl border border-border shadow-lg sticky top-24 overflow-hidden">
                <div className="bg-gradient-to-br from-primary via-accent to-primary p-5">
                  <h2 className="text-lg font-bold text-white mb-4">
                    💰 Chi tiết thanh toán
                  </h2>

                  {/* Total Price - Big & Bold */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                    <p className="text-xs text-white/80 mb-1">
                      Tổng thanh toán
                    </p>
                    {totalDiscount > 0 && (
                      <p className="text-sm text-white/60 line-through">
                        {subtotal.toLocaleString()}đ
                      </p>
                    )}
                    <p className="text-3xl font-bold text-white">
                      {totalPrice.toLocaleString()}đ
                    </p>
                    {totalDiscount > 0 && (
                      <p className="text-xs text-green-300 mt-2 flex items-center gap-1">
                        <span>🎉</span>
                        Tiết kiệm {totalDiscount.toLocaleString()}đ
                      </p>
                    )}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="p-5 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Giá vé ({selectedSeats?.length} ghế)
                    </span>
                    <span className="font-semibold">
                      {subtotal.toLocaleString()}đ
                    </span>
                  </div>

                  {promoDiscount > 0 && (
                    <>
                      <Separator />
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600 flex items-center gap-1">
                          <Gift className="h-3 w-3" />
                          Mã giảm giá
                        </span>
                        <span className="font-semibold text-green-600">
                          -{promoDiscount.toLocaleString()}đ
                        </span>
                      </div>
                    </>
                  )}

                  {pointsDiscount > 0 && (
                    <>
                      <Separator />
                      <div className="flex justify-between text-sm">
                        <span className="text-amber-600 flex items-center gap-1">
                          <Sparkles className="h-3 w-3" />
                          Điểm thưởng
                        </span>
                        <span className="font-semibold text-amber-600">
                          -{pointsDiscount.toLocaleString()}đ
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* CTA Button */}
                <div className="p-5 pt-0">
                  <Button
                    type="submit"
                    form="passenger-form"
                    className="w-full h-12 text-base font-bold"
                    size="lg"
                    variant="accent"
                  >
                    Xác nhận & Thanh toán
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    Bằng việc thanh toán, bạn đồng ý với{" "}
                    <a href="#" className="text-primary hover:underline">
                      Điều khoản dịch vụ
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
