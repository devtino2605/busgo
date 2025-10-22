import Link from "next/link";
import { Button } from "./ui/button";
import {
  Handshake,
  TrendingUp,
  Users,
  CreditCard,
  ArrowRight,
} from "lucide-react";
import { Card } from "./ui/card";

const PartnerCTA = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-orange-50 via-red-50 to-pink-50 dark:from-orange-950 dark:via-red-950 dark:to-pink-950">
      <div className="container mx-auto max-w-6xl">
        <Card className="border-2 border-orange-200 dark:border-orange-800 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left - Content */}
            <div className="p-8 md:p-12">
              <div className="inline-flex items-center gap-2 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 px-3 py-1 rounded-full text-sm font-medium mb-4">
                <Handshake className="w-4 h-4" />
                Dành cho nhà xe
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Trở thành đối tác của BusGo
              </h2>

              <p className="text-muted-foreground text-lg mb-6">
                Tham gia nền tảng đặt vé xe khách lớn nhất Việt Nam. Tăng doanh
                thu, tiếp cận hàng triệu khách hàng mỗi tháng.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Tăng doanh thu 40%+</div>
                    <div className="text-sm text-muted-foreground">
                      Trung bình sau 3 tháng
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-semibold">2M+ khách hàng</div>
                    <div className="text-sm text-muted-foreground">
                      Trên toàn quốc
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <div className="font-semibold">Thanh toán nhanh</div>
                    <div className="text-sm text-muted-foreground">
                      Rút tiền hàng tuần
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/become-partner">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white gap-2 group"
                >
                  Đăng ký ngay
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* Right - Image/Visual */}
            <div className="relative h-full min-h-[300px] md:min-h-[400px] bg-gradient-to-br from-orange-400 to-red-500">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>

              <div className="relative h-full flex items-center justify-center p-8">
                <div className="text-center text-white">
                  <div className="text-6xl md:text-8xl font-bold mb-4 drop-shadow-lg">
                    500+
                  </div>
                  <div className="text-xl md:text-2xl font-semibold mb-2">
                    Nhà xe đối tác
                  </div>
                  <div className="text-white/80">
                    Đang kinh doanh hiệu quả trên BusGo
                  </div>

                  {/* Floating badges */}
                  <div className="mt-8 flex flex-wrap justify-center gap-2">
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                      ✅ Miễn phí đăng ký
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                      ⚡ Duyệt trong 24h
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                      🎯 Hoa hồng thấp
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PartnerCTA;
