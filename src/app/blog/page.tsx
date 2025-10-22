"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  TrendingUp,
  Clock,
  User,
  Search,
  ChevronRight,
  Star,
  ArrowRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Blog post type
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

// Category type
interface Category {
  name: string;
  image: string;
  count: number;
  slug: string;
}

const BlogPage = () => {
  // Featured blog posts
  const featuredPosts: BlogPost[] = [
    {
      id: 1,
      title: "Hướng Dẫn Du Lịch Hà Nội - Sapa Bằng Xe Khách",
      excerpt:
        "Khám phá vẻ đẹp miền Bắc với hành trình xe khách thoải mái, ngắm cảnh núi rừng Tây Bắc hùng vĩ",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      category: "Hướng Dẫn Du Lịch",
      author: "Minh Anh",
      date: "20/10/2025",
      readTime: "8 phút",
      tags: ["Sapa", "Hà Nội", "Miền Bắc"],
      featured: true,
    },
    {
      id: 2,
      title: "Top 10 Tuyến Đường Xe Khách Đẹp Nhất Việt Nam",
      excerpt:
        "Những cung đường ven biển tuyệt đẹp từ Nha Trang đến Quy Nhơn, trải nghiệm không thể bỏ lỡ",
      image:
        "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800&q=80",
      category: "Top 10",
      author: "Tuấn Anh",
      date: "18/10/2025",
      readTime: "10 phút",
      tags: ["Nha Trang", "Quy Nhơn", "Ven biển"],
      featured: true,
    },
    {
      id: 3,
      title: "Kinh Nghiệm Đi Xe Khách Đường Dài An Toàn",
      excerpt:
        "Những điều cần biết khi đi xe khách đường dài: từ chuẩn bị hành lý đến giữ gìn sức khỏe",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
      category: "Kinh Nghiệm",
      author: "Thu Hà",
      date: "15/10/2025",
      readTime: "6 phút",
      tags: ["Tips", "An toàn", "Đường dài"],
      featured: true,
    },
  ];

  // Recent blog posts
  const recentPosts: BlogPost[] = [
    {
      id: 4,
      title: "Khám Phá Đà Lạt: Hành Trình Từ Sài Gòn",
      excerpt:
        "Cung đường cao nguyên thơ mộng, trải nghiệm xe giường nằm cao cấp đến thành phố ngàn hoa",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      category: "Hướng Dẫn",
      author: "Quang Minh",
      date: "12/10/2025",
      readTime: "7 phút",
      tags: ["Đà Lạt", "Sài Gòn"],
    },
    {
      id: 5,
      title: "25 Địa Điểm Check-in Đẹp Dọc Đường Hồ Chí Minh",
      excerpt:
        "Những điểm dừng chân tuyệt vời trên hành trình xuyên Việt bằng xe khách",
      image:
        "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
      category: "Check-in",
      author: "Lan Anh",
      date: "10/10/2025",
      readTime: "12 phút",
      tags: ["Check-in", "Đường Hồ Chí Minh"],
    },
    {
      id: 6,
      title: "Du Lịch Phú Quốc: Hướng Dẫn Chi Tiết",
      excerpt:
        "Từ việc chọn xe khách, đến tour du lịch đảo ngọc - hướng dẫn từ A-Z",
      image:
        "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&q=80",
      category: "Đảo Đảo",
      author: "Hải Đăng",
      date: "08/10/2025",
      readTime: "9 phút",
      tags: ["Phú Quốc", "Đảo ngọc"],
    },
    {
      id: 7,
      title: "15 Món Ăn Phải Thử Khi Đi Xe Khách Xuyên Việt",
      excerpt:
        "Ẩm thực đặc sản tại các điểm dừng chân trên hành trình khám phá Việt Nam",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
      category: "Ẩm Thực",
      author: "Bảo Ngọc",
      date: "05/10/2025",
      readTime: "8 phút",
      tags: ["Ẩm thực", "Văn hóa"],
    },
    {
      id: 8,
      title: "Cẩm Nang Đi Xe Khách Mùa Lễ Hội",
      excerpt: "Đặt vé sớm, chọn chỗ ngồi và những mẹo hay cho mùa cao điểm",
      image:
        "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&q=80",
      category: "Cẩm Nang",
      author: "Văn Toàn",
      date: "02/10/2025",
      readTime: "5 phút",
      tags: ["Lễ hội", "Tips"],
    },
    {
      id: 9,
      title: "Hành Trình Khám Phá Miền Tây Sông Nước",
      excerpt:
        "Từ Sài Gòn đến Cần Thơ, trải nghiệm văn hóa sông nước miền Tây Nam Bộ",
      image:
        "https://images.unsplash.com/photo-1552799446-159ba9523315?w=800&q=80",
      category: "Miền Tây",
      author: "Thanh Tùng",
      date: "28/09/2025",
      readTime: "10 phút",
      tags: ["Miền Tây", "Cần Thơ"],
    },
  ];

  // Travel guide posts
  const travelGuides: BlogPost[] = [
    {
      id: 10,
      title: "Hướng Dẫn Đi Hạ Long Từ Hà Nội",
      excerpt: "Chi tiết lộ trình, giá vé và kinh nghiệm du lịch Vịnh Hạ Long",
      image:
        "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&q=80",
      category: "Hướng Dẫn",
      author: "Mai Lan",
      date: "25/09/2025",
      readTime: "7 phút",
      tags: ["Hạ Long", "Hà Nội"],
    },
    {
      id: 11,
      title: "30 Điểm Đến Đẹp Nhất Miền Bắc",
      excerpt: "Khám phá vẻ đẹp miền Bắc qua các tuyến xe khách thuận tiện",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80",
      category: "Top List",
      author: "Hoàng Long",
      date: "22/09/2025",
      readTime: "15 phút",
      tags: ["Miền Bắc", "Top 30"],
    },
    {
      id: 12,
      title: "Kinh Nghiệm Đi Xe Giường Nằm",
      excerpt: "Cách chọn xe, chỗ ngồi và giữ gìn đồ đạc an toàn",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80",
      category: "Tips",
      author: "Đức Anh",
      date: "20/09/2025",
      readTime: "6 phút",
      tags: ["Giường nằm", "An toàn"],
    },
  ];

  // Categories
  const categories: Category[] = [
    {
      name: "Miền Bắc",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&q=80",
      count: 45,
      slug: "mien-bac",
    },
    {
      name: "Miền Trung",
      image:
        "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=400&q=80",
      count: 38,
      slug: "mien-trung",
    },
    {
      name: "Miền Nam",
      image:
        "https://images.unsplash.com/photo-1552799446-159ba9523315?w=400&q=80",
      count: 52,
      slug: "mien-nam",
    },
    {
      name: "Đảo Đảo",
      image:
        "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=400&q=80",
      count: 28,
      slug: "dao-dao",
    },
    {
      name: "Cao Nguyên",
      image:
        "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&q=80",
      count: 22,
      slug: "cao-nguyen",
    },
    {
      name: "Ven Biển",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80",
      count: 35,
      slug: "ven-bien",
    },
  ];

  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
          <div className="absolute inset-0 bg-black/40" />
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl">
              KHÁM PHÁ. TRẢI NGHIỆM. YÊU VIỆT NAM.
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-lg">
              Cẩm nang du lịch bằng xe khách khắp Việt Nam - Chia sẻ những hành
              trình, trải nghiệm và điểm đến tuyệt vời trên mọi cung đường
            </p>
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6"
              asChild
            >
              <Link href="#blog-posts">
                Bắt Đầu Khám Phá <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronRight className="w-8 h-8 text-white rotate-90" />
        </motion.div>
      </section>

      {/* Featured In Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <h3 className="text-center text-gray-600 mb-8 font-semibold">
            Được Đề Cập Trên
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {["VnExpress", "Tuổi Trẻ", "Thanh Niên", "Dân Trí"].map((brand) => (
              <div
                key={brand}
                className="text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-500 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
                  alt="Author"
                  width={128}
                  height={128}
                  className="object-cover"
                />
              </div>

              <h2 className="text-4xl font-bold mb-6 text-gray-800">
                Cảm Ơn Bạn Đã Ghé Thăm!
              </h2>

              <div className="prose prose-lg max-w-none text-gray-600 space-y-4">
                <p>
                  Tôi là <strong>Nguyễn Minh Anh</strong>, người sáng lập BusGo
                  Blog. Tôi đã đi khắp Việt Nam bằng xe khách trong 7 năm qua.
                </p>
                <p>
                  Tôi bắt đầu blog du lịch này vào năm 2020 để ghi lại những
                  chuyến đi của mình, chia sẻ những trải nghiệm và giúp mọi
                  người khám phá Việt Nam theo cách thú vị nhất bằng phương tiện
                  xe khách - vừa tiết kiệm, vừa thoải mái.
                </p>
                <p>
                  Tất cả các bài viết và hình ảnh trên trang web này đều đến từ
                  trải nghiệm thực tế của tôi trên các cung đường Việt Nam.
                </p>
                <p>
                  Tôi đã hợp tác với nhiều hãng xe uy tín và được giới thiệu
                  trên các trang tin tức lớn như VnExpress, Tuổi Trẻ và Dân Trí.
                </p>
                <p>
                  Tôi chưa đi hết Việt Nam, nhưng đó là mục tiêu của tôi. Hy
                  vọng blog này sẽ giúp và truyền cảm hứng cho bạn trong những
                  chuyến hành trình của riêng mình!
                </p>
              </div>

              <div className="flex justify-center gap-4 mt-8">
                <Button variant="outline" asChild>
                  <Link href="/about">Tìm Hiểu Thêm Về Tôi</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20" id="blog-posts">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Bài Viết Nổi Bật
            </h2>
            <p className="text-xl text-gray-600">
              Những hướng dẫn và kinh nghiệm du lịch được yêu thích nhất
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {featuredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group h-full">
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
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full mt-4" variant="outline" asChild>
                      <Link href={`/blog/${post.id}`}>
                        Đọc Tiếp <ChevronRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Guides Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Cẩm Nang Du Lịch
            </h2>
            <p className="text-xl text-gray-600">
              Hướng dẫn chi tiết cho những chuyến đi hoàn hảo
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {travelGuides.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.id}`}>
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer h-full">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-blue-600 transition-colors uppercase">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {post.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/blog/guides">
                Xem Tất Cả Cẩm Nang <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories/Destinations */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Điểm Đến
            </h2>
            <p className="text-xl text-gray-600">
              Chọn một vùng miền và bắt đầu khám phá!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/category/${category.slug}`}>
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <h3 className="text-3xl font-bold mb-2">
                          {category.name}
                        </h3>
                        <p className="text-sm opacity-90">
                          {category.count} bài viết
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/blog/destinations">
                Xem Tất Cả Điểm Đến <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Bài Viết Mới Nhất
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {recentPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="md:flex">
                    <div className="md:w-1/3 relative h-64 md:h-auto overflow-hidden">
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
                    <CardContent className="md:w-2/3 p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4">{post.excerpt}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <Button variant="ghost" asChild>
                          <Link href={`/blog/${post.id}`}>
                            Đọc Tiếp <ChevronRight className="w-4 h-4 ml-1" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/blog/all">
                Xem Tất Cả Bài Viết <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-4">Nhận Bản Tin Du Lịch</h2>
            <p className="text-xl mb-8 opacity-90">
              Đăng ký để nhận những bài viết mới nhất, mẹo du lịch và ưu đãi đặc
              biệt từ BusGo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 bg-white/20 border-white/30 text-white placeholder:text-white/60"
              />
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Đăng Ký
              </Button>
            </div>
            <p className="text-sm mt-4 opacity-75">
              Chúng tôi tôn trọng quyền riêng tư của bạn. Hủy đăng ký bất cứ lúc
              nào.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
