"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  Shield,
  Award,
  CheckCircle,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const partners = [
  {
    id: 1,
    name: "Phương Trang FUTA Bus Lines",
    shortName: "Phương Trang",
    logo: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=200&h=200&fit=crop",
    rating: 4.8,
    totalReviews: "12,450",
    routes: "500+",
    vehicles: "1,200+",
    experience: "25 năm",
    verified: true,
    popular: true,
    features: ["Wifi miễn phí", "Ghế nằm cao cấp", "Đúng giờ"],
    color: "from-orange-500 to-red-500",
  },
  {
    id: 2,
    name: "Mai Linh Express",
    shortName: "Mai Linh",
    logo: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=200&h=200&fit=crop",
    rating: 4.7,
    totalReviews: "9,320",
    routes: "450+",
    vehicles: "800+",
    experience: "20 năm",
    verified: true,
    popular: true,
    features: ["An toàn hàng đầu", "Giá cả hợp lý", "Dịch vụ tốt"],
    color: "from-green-500 to-emerald-600",
  },
  {
    id: 3,
    name: "Kumho Việt Thanh",
    shortName: "Kumho",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
    rating: 4.9,
    totalReviews: "8,150",
    routes: "380+",
    vehicles: "650+",
    experience: "18 năm",
    verified: true,
    popular: true,
    features: ["Tiện nghi cao cấp", "Xe mới", "Lái xe chuyên nghiệp"],
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: 4,
    name: "Thành Bưởi",
    shortName: "Thành Bưởi",
    logo: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=200&h=200&fit=crop",
    rating: 4.6,
    totalReviews: "7,890",
    routes: "420+",
    vehicles: "550+",
    experience: "22 năm",
    verified: true,
    popular: false,
    features: ["Phục vụ tận tâm", "Giá tốt", "Nhiều tuyến"],
    color: "from-red-500 to-pink-600",
  },
  {
    id: 5,
    name: "Hoàng Long",
    shortName: "Hoàng Long",
    logo: "https://images.unsplash.com/photo-1589384267710-a4aae0cbde8c?w=200&h=200&fit=crop",
    rating: 4.7,
    totalReviews: "6,540",
    routes: "350+",
    vehicles: "480+",
    experience: "15 năm",
    verified: true,
    popular: false,
    features: ["Chuyên nghiệp", "Đa tuyến", "Uy tín"],
    color: "from-yellow-500 to-amber-600",
  },
  {
    id: 6,
    name: "Hà Linh",
    shortName: "Hà Linh",
    logo: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=200&h=200&fit=crop",
    rating: 4.5,
    totalReviews: "5,230",
    routes: "300+",
    vehicles: "420+",
    experience: "12 năm",
    verified: true,
    popular: false,
    features: ["Nhanh chóng", "Tiện lợi", "An toàn"],
    color: "from-purple-500 to-violet-600",
  },
  {
    id: 7,
    name: "Hải Vân",
    shortName: "Hải Vân",
    logo: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=200&fit=crop",
    rating: 4.6,
    totalReviews: "4,890",
    routes: "280+",
    vehicles: "380+",
    experience: "14 năm",
    verified: true,
    popular: false,
    features: ["Thoải mái", "Sạch sẽ", "Đúng giờ"],
    color: "from-sky-500 to-blue-600",
  },
  {
    id: 8,
    name: "Sao Việt",
    shortName: "Sao Việt",
    logo: "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=200&h=200&fit=crop",
    rating: 4.4,
    totalReviews: "3,670",
    routes: "250+",
    vehicles: "320+",
    experience: "10 năm",
    verified: true,
    popular: false,
    features: ["Giá rẻ", "Nhiều chuyến", "Tiện lợi"],
    color: "from-indigo-500 to-purple-600",
  },
];

const BusPartners = () => {
  const [selectedPartner, setSelectedPartner] = useState<number | null>(null);

  return (
    <section className="py-4 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
          <div className="text-center p-6 rounded-2xl bg-white border-2 border-orange-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-2">
              50+
            </div>
            <div className="text-sm text-gray-600 font-medium">
              Nhà xe uy tín
            </div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white border-2 border-green-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent mb-2">
              1000+
            </div>
            <div className="text-sm text-gray-600 font-medium">Tuyến đường</div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white border-2 border-blue-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-600 bg-clip-text text-transparent mb-2">
              100%
            </div>
            <div className="text-sm text-gray-600 font-medium">
              Được xác thực
            </div>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white border-2 border-amber-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mb-2">
              4.7⭐
            </div>
            <div className="text-sm text-gray-600 font-medium">Đánh giá TB</div>
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((partner) => (
            <Card
              key={partner.id}
              className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/50 bg-white cursor-pointer"
              onClick={() =>
                setSelectedPartner(
                  selectedPartner === partner.id ? null : partner.id
                )
              }
            >
              {/* Popular Badge */}
              {partner.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge
                    className={`bg-gradient-to-r ${partner.color} text-white border-0 shadow-lg`}
                  >
                    🔥 Phổ biến
                  </Badge>
                </div>
              )}

              {/* Logo Section */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-10`}
                />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="relative w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                {/* Verified Badge */}
                {partner.verified && (
                  <div className="absolute bottom-3 left-3">
                    <div className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                      <CheckCircle className="w-3 h-3" />
                      <span>Đã xác thực</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Name & Rating */}
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-primary transition-colors line-clamp-1">
                    {partner.shortName}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-amber-700">
                        {partner.rating}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      ({partner.totalReviews} đánh giá)
                    </span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-2 mb-3 pb-3 border-b border-gray-100">
                  <div className="text-center bg-gray-50 rounded-lg p-2">
                    <div className="text-sm font-bold text-gray-800">
                      {partner.routes}
                    </div>
                    <div className="text-xs text-gray-500">Tuyến</div>
                  </div>
                  <div className="text-center bg-gray-50 rounded-lg p-2">
                    <div className="text-sm font-bold text-gray-800">
                      {partner.vehicles}
                    </div>
                    <div className="text-xs text-gray-500">Xe</div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-1.5">
                  {partner.features.slice(0, 2).map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${partner.color}`}
                      />
                      <span className="text-xs text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Experience */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      <span className="text-xs text-gray-600">
                        {partner.experience} kinh nghiệm
                      </span>
                    </div>
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Hover Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
              />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full shadow-lg">
            <Users className="w-5 h-5" />
            <span className="font-semibold">
              Cùng hợp tác với 100,000+ khách hàng tin tưởng
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusPartners;
