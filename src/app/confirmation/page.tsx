"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  CheckCircle,
  Download,
  Home,
  CreditCard,
  Smartphone,
  Wallet,
  Building2,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { useEffect, useState, use } from "react";

interface ConfirmationProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function Confirmation({ searchParams }: ConfirmationProps) {
  const router = useRouter();

  // ✅ Unwrap searchParams with React.use() for Next.js 15
  const params = use(searchParams);

  // ✅ Get data from unwrapped params
  const bookingCode = (params.bookingCode as string) || "";
  const company = (params.company as string) || "";
  const departureTime = (params.departureTime as string) || "";
  const arrivalTime = (params.arrivalTime as string) || "";
  const from = (params.from as string) || "";
  const to = (params.to as string) || "";
  const selectedSeatsStr = (params.selectedSeats as string) || "[]";
  const selectedSeats = JSON.parse(selectedSeatsStr);
  const totalPrice = parseFloat((params.totalPrice as string) || "0");
  const passengerName = (params.passengerName as string) || "";
  const passengerEmail = (params.passengerEmail as string) || "";
  const passengerPhone = (params.passengerPhone as string) || "";

  // 💳 Payment states
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Payment methods data
  const paymentMethods = [
    {
      id: "momo",
      name: "Ví MoMo",
      icon: Wallet,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
      description: "Thanh toán qua ví điện tử MoMo",
    },
    {
      id: "zalopay",
      name: "ZaloPay",
      icon: Wallet,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      description: "Thanh toán qua ví ZaloPay",
    },
    {
      id: "vnpay",
      name: "VNPAY",
      icon: CreditCard,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      description: "Thanh toán qua cổng VNPAY",
    },
    {
      id: "card",
      name: "Thẻ ATM/Visa/Master",
      icon: CreditCard,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      description: "Thanh toán bằng thẻ ngân hàng",
    },
    {
      id: "banking",
      name: "Chuyển khoản ngân hàng",
      icon: Building2,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      description: "Chuyển khoản qua Internet Banking",
    },
    {
      id: "counter",
      name: "Thanh toán tại quầy",
      icon: Smartphone,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      description: "Thanh toán khi lên xe",
    },
  ];

  const handleDownload = () => {
    toast.success("Tính năng tải vé sẽ sớm có sẵn!");
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      toast.error("Vui lòng chọn phương thức thanh toán!");
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
      toast.success("Thanh toán thành công!");
    }, 2000);
  };

  // Redirect if no booking code
  useEffect(() => {
    if (!bookingCode) {
      router.push("/");
    }
  }, [bookingCode, router]);

  if (!bookingCode) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="bg-card p-8 rounded-lg border border-border shadow-lg animate-fade-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Đặt vé thành công!
              </h1>
              <p className="text-muted-foreground">
                Vé xe của bạn đã được đặt thành công
              </p>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-6">
              <p className="text-sm text-muted-foreground mb-1">Mã đặt vé</p>
              <p className="text-3xl font-bold text-primary tracking-wider">
                {bookingCode}
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-semibold text-foreground">
                Chi tiết hành trình
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Nhà xe</p>
                  <p className="font-semibold text-foreground">{company}</p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">
                    Tuyến đường
                  </p>
                  <p className="font-semibold text-foreground">
                    {from} → {to}
                  </p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">
                    Giờ khởi hành
                  </p>
                  <p className="font-semibold text-foreground">
                    {departureTime}
                  </p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Giờ đến</p>
                  <p className="font-semibold text-foreground">{arrivalTime}</p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Số ghế</p>
                  <p className="font-semibold text-foreground">
                    {selectedSeats?.sort().join(", ")}
                  </p>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">
                    Tổng tiền
                  </p>
                  <p className="font-semibold text-primary text-xl">
                    {totalPrice?.toLocaleString()}đ
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8 border-t border-border pt-6">
              <h2 className="text-xl font-semibold text-foreground">
                Thông tin hành khách
              </h2>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <div>
                  <p className="text-sm text-muted-foreground">Họ tên</p>
                  <p className="font-semibold text-foreground">
                    {passengerName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold text-foreground">
                    {passengerEmail}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Số điện thoại</p>
                  <p className="font-semibold text-foreground">
                    {passengerPhone}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleDownload}
                className="flex-1"
                variant="accent"
                size="lg"
              >
                <Download className="mr-2 h-4 w-4" />
                Tải vé
              </Button>
              <Button
                onClick={() => router.push("/")}
                className="flex-1"
                variant="outline"
                size="lg"
              >
                <Home className="mr-2 h-4 w-4" />
                Về trang chủ
              </Button>
            </div>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-900 dark:text-blue-300">
                <strong>Lưu ý:</strong> Email xác nhận đã được gửi đến{" "}
                {passengerEmail}. Vui lòng có mặt tại điểm đón ít nhất 15 phút
                trước giờ khởi hành.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
