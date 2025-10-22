"use client";

import SearchForm from "@/components/SearchForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PromotionalBanner from "@/components/PromotionalBanner";
import PopularRoutes from "@/components/PopularRoutes";
import StatsSection from "@/components/StatsSection";
import ReviewsList from "@/components/ReviewsList";
import LiveChat from "@/components/LiveChat";
import HeroVideo from "@/components/HeroVideo";
import CampaignBanner from "@/components/CampaignBanner";
import BusPartners from "@/components/BusPartners";
import BlogNews from "@/components/BlogNews";
import TrustIndicators from "@/components/TrustIndicators";
import { ScrollAnimationWrapper } from "@/components/ScrollAnimationWrapper";
import {
  MapPin,
  Shield,
  Clock,
  CreditCard,
  Star,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Campaign Banner Popup */}
      <CampaignBanner />

      {/* Hero Section - Enhanced Professional Version */}
      <section className="relative bg-gradient-to-br from-primary via-blue-600 to-purple-700 text-white py-20 px-4 overflow-hidden min-h-[700px] flex items-center">
        {/* Video Background */}
        <HeroVideo />

        <div className="container mx-auto relative z-10">
          {/* Trust Badges at Top */}

          {/* Enhanced Headline with Gradient Text */}
          <div className="max-w-4xl mx-auto text-center mb-10 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Đặt Vé Xe Khách
              <span className="block mt-2 bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Dễ Dàng & Nhanh Chóng
              </span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-white/95 font-medium mb-8 max-w-2xl mx-auto leading-relaxed">
              Đặt vé trực tuyến chỉ trong 30 giây. An toàn, giá tốt và tiện lợi
              cho mọi hành trình của bạn.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-8 py-6 rounded-full shadow-2xl hover-lift group"
                onClick={() =>
                  document
                    .getElementById("search-form")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Đặt vé ngay
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-8 py-6 rounded-full backdrop-blur-md"
                onClick={() =>
                  document
                    .getElementById("popular-routes")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Xem tuyến phổ biến
              </Button>
            </div>
          </div>

          {/* Search Form with ID for scroll target */}
          <div className="max-w-5xl mx-auto" id="search-form">
            <SearchForm />
          </div>

          {/* Quick Stats Bar */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-fade-in">
            <div className="text-center bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-1">1000+</div>
              <div className="text-sm text-white/80">Tuyến đường</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-1">50+</div>
              <div className="text-sm text-white/80">Hãng xe</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-1">100K+</div>
              <div className="text-sm text-white/80">Vé đã bán</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="text-3xl md:text-4xl font-bold mb-1">4.9★</div>
              <div className="text-sm text-white/80">Đánh giá TB</div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-16 md:h-24"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z"
              fill="hsl(var(--background))"
              opacity="1"
            />
          </svg>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <TrustIndicators />
      </ScrollAnimationWrapper>

      {/* Features Section - Tại sao chọn BusGo */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Tại sao chọn chúng tôi
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Lợi ích khi đặt vé tại BusGo
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Trải nghiệm đặt vé hiện đại, tiện lợi và an toàn nhất cho mọi
                chuyến đi
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-t-2xl"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  Mạng lưới rộng khắp
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Kết nối 1000+ tuyến đường trên toàn quốc, đưa bạn đến mọi điểm
                  đến mong muốn
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-t-2xl"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  An toàn & Bảo mật
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Thanh toán được mã hóa SSL, thông tin bảo mật tuyệt đối với
                  50+ nhà xe uy tín
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-t-2xl"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  Hỗ trợ 24/7
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Đội ngũ tư vấn chuyên nghiệp luôn sẵn sàng hỗ trợ mọi lúc, mọi
                  nơi qua chat & hotline
                </p>
              </div>

              <div className="group relative p-8 rounded-2xl bg-white border border-gray-200 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-t-2xl"></div>
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <CreditCard className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  Thanh toán linh hoạt
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Hỗ trợ đa dạng: ATM, Visa, MoMo, ZaloPay, VNPay và thanh toán
                  tại quầy
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Promotional Banner */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <PromotionalBanner />
      </ScrollAnimationWrapper>

      {/* Popular Routes - Tuyến phổ biến */}
      <ScrollAnimationWrapper animation="slide-in-up">
        <div id="popular-routes">
          <PopularRoutes />
        </div>
      </ScrollAnimationWrapper>

      {/* Stats Section - Thống kê ấn tượng */}
      <ScrollAnimationWrapper animation="scale-in">
        <StatsSection />
      </ScrollAnimationWrapper>

      {/* Bus Partners - Đối tác hãng xe */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                Đối tác tin cậy
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Hợp tác cùng các hãng xe hàng đầu
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Chúng tôi kết nối với 50+ nhà xe uy tín trên toàn quốc
              </p>
            </div>
            <BusPartners />
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Customer Reviews - Đánh giá khách hàng */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-semibold mb-4">
                ⭐ 4.9/5 trên 10,000+ đánh giá
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Khách hàng nói gì về chúng tôi
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Hơn 100,000 khách hàng đã tin tưởng và hài lòng với dịch vụ của
                BusGo
              </p>
            </div>
            <ReviewsList />
          </div>
        </section>
      </ScrollAnimationWrapper>

      {/* Blog & News - Tin tức & Hướng dẫn */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <BlogNews />
      </ScrollAnimationWrapper>

      {/* CTA Section - Call to Action */}
      <ScrollAnimationWrapper animation="fade-in-up">
        <section className="py-20 px-4 bg-gradient-to-r from-primary via-blue-600 to-purple-700 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGgxMnYxMkg0OHYtMTJ6bTI0IDBoMTJ2MTJINDB2LTEyem0yNCAwaDEydjEySDY0di0xMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10"></div>

          <div className="container mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Sẵn sàng cho chuyến đi tiếp theo?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Đặt vé ngay hôm nay và nhận ưu đãi giảm giá 30% cho lần đầu tiên!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 font-bold text-lg px-10 py-7 rounded-full shadow-2xl hover:scale-105 transition-transform"
                onClick={() =>
                  document
                    .getElementById("search-form")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Đặt vé ngay
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-10 py-7 rounded-full"
              >
                Tải ứng dụng
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 items-center">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span className="text-white/90">Hoàn tiền 100%</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-400" />
                <span className="text-white/90">Bảo mật SSL</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span className="text-white/90">Đánh giá 4.9/5</span>
              </div>
            </div>
          </div>
        </section>
      </ScrollAnimationWrapper>

      <Footer />
      <LiveChat />
    </div>
  );
}
