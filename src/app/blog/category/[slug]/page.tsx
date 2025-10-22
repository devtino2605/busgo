"use client";

import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, User, ChevronRight, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const CategoryPage = () => {
  const params = useParams();
  const slug = params.slug as string;

  // Mock data - trong production sẽ fetch từ API
  const categoryInfo: Record<
    string,
    { name: string; description: string; image: string }
  > = {
    "mien-bac": {
      name: "Miền Bắc",
      description:
        "Khám phá vùng đất phương Bắc với những cung đường núi rừng hùng vĩ, bản làng văn hóa đặc sắc",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1600&q=80",
    },
    "mien-trung": {
      name: "Miền Trung",
      description:
        "Chiêm ngưỡng vẻ đẹp duyên dáng của miền Trung với biển xanh, cát trắng và di sản văn hóa",
      image:
        "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=1600&q=80",
    },
    "mien-nam": {
      name: "Miền Nam",
      description:
        "Trải nghiệm sự sôi động của miền Nam với văn hóa sông nước độc đáo",
      image:
        "https://images.unsplash.com/photo-1552799446-159ba9523315?w=1600&q=80",
    },
    "dao-dao": {
      name: "Đảo Đảo",
      description:
        "Những hòn đảo thiên đường với biển xanh ngắt và bãi cát trắng mịn",
      image:
        "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=1600&q=80",
    },
    "cao-nguyen": {
      name: "Cao Nguyên",
      description:
        "Những vùng cao nguyên thơ mộng với khí hậu mát mẻ quanh năm",
      image:
        "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=1600&q=80",
    },
    "ven-bien": {
      name: "Ven Biển",
      description:
        "Cung đường biển đẹp nhất Việt Nam với cảnh quan thiên nhiên tuyệt vời",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80",
    },
  };

  const category = categoryInfo[slug] || categoryInfo["mien-bac"];

  const posts = [
    {
      id: 1,
      title: "Hướng Dẫn Du Lịch Hà Nội - Sapa Bằng Xe Khách",
      excerpt:
        "Khám phá vẻ đẹp miền Bắc với hành trình xe khách thoải mái, ngắm cảnh núi rừng Tây Bắc hùng vĩ",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      category: category.name,
      author: "Minh Anh",
      date: "20/10/2025",
      readTime: "8 phút",
      tags: ["Sapa", "Hà Nội"],
    },
    {
      id: 2,
      title: "Khám Phá Hạ Long - Kỳ Quan Thiên Nhiên Thế Giới",
      excerpt:
        "Hành trình từ Hà Nội đến Hạ Long, chiêm ngưỡng vẻ đẹp của Di sản Thiên nhiên thế giới",
      image:
        "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
      category: category.name,
      author: "Thu Hà",
      date: "18/10/2025",
      readTime: "10 phút",
      tags: ["Hạ Long", "UNESCO"],
    },
    {
      id: 3,
      title: "Mùa Lúa Chín Ở Mù Cang Chải",
      excerpt:
        "Thời điểm đẹp nhất để ngắm ruộng bậc thang vàng óng tại Mù Cang Chải, Yên Bái",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
      category: category.name,
      author: "Quang Minh",
      date: "15/10/2025",
      readTime: "7 phút",
      tags: ["Mù Cang Chải", "Ruộng bậc thang"],
    },
    {
      id: 4,
      title: "Ninh Bình - Vịnh Hạ Long Trên Cạn",
      excerpt:
        "Khám phá Tràng An, Tam Cốc Bích Động và những cảnh đẹp tuyệt vời ở Ninh Bình",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      category: category.name,
      author: "Lan Anh",
      date: "12/10/2025",
      readTime: "9 phút",
      tags: ["Ninh Bình", "Tràng An"],
    },
    {
      id: 5,
      title: "Hà Giang Loop - Hành Trình Chinh Phục Đèo Mã Pí Lèng",
      excerpt: "Cung đường phượt đẹp nhất Việt Nam qua những con đèo hiểm trở",
      image:
        "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&q=80",
      category: category.name,
      author: "Tuấn Anh",
      date: "10/10/2025",
      readTime: "12 phút",
      tags: ["Hà Giang", "Mã Pí Lèng"],
    },
    {
      id: 6,
      title: "Mai Châu - Thiên Đường Nghỉ Dưỡng Cuối Tuần",
      excerpt: "Trải nghiệm văn hóa Thái tại Mai Châu, chỉ 3 tiếng từ Hà Nội",
      image:
        "https://images.unsplash.com/photo-1552799446-159ba9523315?w=800&q=80",
      category: category.name,
      author: "Bảo Ngọc",
      date: "08/10/2025",
      readTime: "6 phút",
      tags: ["Mai Châu", "Hòa Bình"],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 text-white/80 mb-4">
              <Link href="/" className="hover:text-white">
                Trang chủ
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">{category.name}</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-8 h-8 text-white" />
              <h1 className="text-5xl md:text-6xl font-bold text-white">
                {category.name}
              </h1>
            </div>
            <p className="text-xl text-white/90">{category.description}</p>
            <div className="mt-6">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {posts.length} bài viết
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group h-full">
                  <Link href={`/blog/${post.id}`}>
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge className="absolute top-4 left-4 bg-blue-600">
                        {post.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs"
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-12">
            <Button variant="outline">Trước</Button>
            <Button variant="default">1</Button>
            <Button variant="outline">2</Button>
            <Button variant="outline">3</Button>
            <Button variant="outline">Sau</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Sẵn sàng cho chuyến đi của bạn?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Đặt vé xe khách ngay hôm nay và khám phá {category.name}
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/search-results">Tìm Chuyến Xe Ngay</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CategoryPage;
