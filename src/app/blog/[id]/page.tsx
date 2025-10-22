"use client";

import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  User,
  Share2,
  Facebook,
  Twitter,
  ChevronRight,
  ArrowLeft,
  Heart,
  MessageCircle,
  Bookmark,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const BlogPostDetail = () => {
  const params = useParams();
  const postId = params.id;

  // Mock data - trong production sẽ fetch từ API
  const blogPost = {
    id: postId,
    title: "Hướng Dẫn Du Lịch Hà Nội - Sapa Bằng Xe Khách",
    excerpt: "Khám phá vẻ đẹp miền Bắc với hành trình xe khách thoải mái",
    content: `
      <h2>Sapa Ở Đâu?</h2>
      <p>Sapa là một thị trấn miền núi nằm ở phía Tây Bắc Việt Nam, thuộc tỉnh Lào Cai. Nơi đây nổi tiếng với khung cảnh núi non hùng vĩ, ruộng bậc thang xanh mướt và văn hóa đặc sắc của các dân tộc thiểu số.</p>

      <p>Sapa nằm ở độ cao khoảng 1,600m so với mực nước biển, mang đến khí hậu mát mẻ quanh năm. Đây là điểm đến lý tưởng cho những ai muốn trốn khỏi sức nóng của thành phố và hòa mình vào thiên nhiên.</p>

      <blockquote>
        <p>"Sapa là viên ngọc quý của miền Bắc Việt Nam, nơi mà bạn có thể ngắm nhìn những cánh đồng bậc thang tuyệt đẹp và trải nghiệm văn hóa độc đáo của người dân tộc."</p>
      </blockquote>

      <img src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80" alt="Ruộng bậc thang Sapa" />

      <h2>Làm Thế Nào Để Đến Sapa</h2>

      <p>Có ba cách chính để đến Sapa từ Hà Nội:</p>

      <h3>• Đi Xe Khách Từ Hà Nội</h3>

      <p>Đây là lựa chọn phổ biến nhất và tiết kiệm nhất. Khoảng cách từ Hà Nội đến Sapa là khoảng 350km, mất khoảng 5-6 giờ di chuyển bằng xe khách.</p>

      <p>Nếu bạn ở khu vực trung tâm Hà Nội, xe thường đón tại các điểm tập trung như Mỹ Đình, Giáp Bát hoặc trung tâm Hà Nội. Sau đó, bạn sẽ di chuyển qua cao tốc Nội Bài - Lào Cai, một trong những tuyến đường cao tốc đẹp nhất Việt Nam.</p>

      <p>Tổng thời gian di chuyển khoảng 5-6 giờ tùy thuộc vào điều kiện giao thông và thời tiết. Chúng tôi khuyên bạn nên chọn xe giường nằm để có chuyến đi thoải mái nhất.</p>

      <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80" alt="Xe giường nằm đi Sapa" />

      <h3>• Đi Tàu Hỏa</h3>

      <p>Một lựa chọn khác là đi tàu hỏa từ Hà Nội đến Lào Cai, sau đó bắt xe buýt hoặc taxi lên Sapa (khoảng 38km).</p>

      <p>Tàu khởi hành từ ga Hà Nội vào buổi tối và đến Lào Cai vào sáng sớm hôm sau. Bạn có thể chọn ghế ngồi cứng, ghế mềm hoặc giường nằm tùy ngân sách.</p>

      <h3>• Thuê Xe Riêng</h3>

      <p>Nếu muốn tự do hơn, bạn có thể thuê xe riêng hoặc xe tự lái. Tuy nhiên, cách này tốn kém hơn và cần kỹ năng lái xe trên đường núi.</p>

      <h2>Các Hãng Xe Khách Uy Tín</h2>

      <p>Dưới đây là danh sách các hãng xe khách chất lượng cao từ Hà Nội đi Sapa mà chúng tôi đã trải nghiệm:</p>

      <h3>1. Sapa Express</h3>
      <p><strong>Sapa Express</strong> là một trong những hãng xe phổ biến nhất. Họ có nhiều chuyến khởi hành trong ngày với xe giường nằm cao cấp, phục vụ chu đáo.</p>
      
      <ul>
        <li>Giá vé: 280,000 - 350,000 VNĐ</li>
        <li>Thời gian khởi hành: 21:00, 22:00, 23:00</li>
        <li>Loại xe: Giường nằm 2 tầng, limousine</li>
        <li>Điểm đón: Mỹ Đình, Cầu Giấy, Hoàn Kiếm</li>
      </ul>

      <h3>2. Hà Sơn Hùng</h3>
      <p>Hàng xe gia đình với phục vụ tốt và giá cả hợp lý. Đây là lựa chọn tốt cho những ai có ngân sách vừa phải.</p>

      <ul>
        <li>Giá vé: 200,000 - 280,000 VNĐ</li>
        <li>Thời gian khởi hành: 20:30, 21:30, 22:30</li>
        <li>Loại xe: Giường nằm tiêu chuẩn</li>
      </ul>

      <h3>3. Eco Sapa</h3>
      <p>Xe limousine sang trọng nhất với ghế massage và không gian riêng tư. Phù hợp cho những ai muốn trải nghiệm cao cấp.</p>

      <ul>
        <li>Giá vé: 400,000 - 600,000 VNĐ</li>
        <li>Thời gian khởi hành: 22:00, 23:00</li>
        <li>Loại xe: Limousine 9-16 chỗ</li>
        <li>Tiện nghi: Ghế massage, wifi, nước uống miễn phí</li>
      </ul>

      <img src="https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=1200&q=80" alt="Interior xe limousine" />

      <h2>Lộ Trình Chi Tiết</h2>

      <p><strong>Thời gian di chuyển:</strong> 5-6 tiếng tùy điều kiện giao thông</p>

      <p>Dưới đây là lộ trình chi tiết cho chuyến đi từ Hà Nội đến Sapa:</p>

      <h3>Các Điểm Dừng Chân Phổ biến</h3>

      <ul>
        <li><strong>Trạm dừng Phú Thọ</strong> - Sau khoảng 2 tiếng đi, bạn sẽ dừng tại trạm nghỉ Phú Thọ để vệ sinh và mua đồ ăn nhẹ</li>
        <li><strong>Yên Bái</strong> - Điểm dừng chính để nghỉ ngơi, ăn uống. Có nhiều quán ăn phục vụ các món đặc sản địa phương</li>
        <li><strong>Lào Cai</strong> - Trước khi lên Sapa, xe sẽ dừng tại thành phố Lào Cai để đón/trả khách</li>
      </ul>

      <h3>Thống Kê Nhanh</h3>

      <ul>
        <li>Khoảng cách: 350 km</li>
        <li>Thời gian: 5-6 giờ</li>
        <li>Độ cao: Từ 10m (Hà Nội) lên 1,600m (Sapa)</li>
        <li>Số điểm dừng: 2-3 điểm</li>
      </ul>

      <h2>Mẹo Hay Cho Chuyến Đi</h2>

      <p>Để có một chuyến đi thoải mái và an toàn nhất, hãy tham khảo những mẹo sau:</p>

      <h3>Trước Chuyến Đi</h3>

      <ul>
        <li><strong>Đặt vé trước 2-3 ngày</strong>, đặc biệt vào cuối tuần và các dịp lễ. Xe thường kín chỗ rất nhanh</li>
        <li><strong>Chọn ghế phía trước</strong> nếu bạn hay say xe. Vị trí giữa xe là thoải mái nhất</li>
        <li><strong>Kiểm tra thời tiết</strong> trước khi đi. Sapa có thể rất lạnh, đặc biệt vào mùa đông</li>
        <li><strong>Chuẩn bị áo khoác ấm</strong> - nhiệt độ có thể xuống dưới 10°C vào ban đêm</li>
      </ul>

      <h3>Trong Chuyến Đi</h3>

      <ul>
        <li>Mang theo <strong>thuốc say xe</strong> nếu bạn hay bị say (uống trước 30 phút khi khởi hành)</li>
        <li>Chuẩn bị <strong>nước uống và đồ ăn nhẹ</strong> - bánh quy, kẹo, trái cây</li>
        <li>Đem theo <strong>tai nghe và sách</strong> để giải trí trên đường</li>
        <li>Mang <strong>túi nilon</strong> phòng trường hợp khẩn cấp</li>
        <li><strong>Giữ tài sản cá nhân</strong> cẩn thận, đặc biệt điện thoại và ví</li>
      </ul>

      <img src="https://images.unsplash.com/photo-1464207687429-7505649dae38?w=1200&q=80" alt="Cảnh núi non Sapa" />

      <h3>An Toàn</h3>

      <ul>
        <li>Luôn <strong>thắt dây an toàn</strong> khi xe đang chạy</li>
        <li>Không <strong>uống rượu bia</strong> trước và trong chuyến đi</li>
        <li>Lưu <strong>số điện thoại tài xế</strong> để liên lạc khi cần</li>
        <li><strong>Kiểm tra đồ đạc</strong> trước khi xuống xe</li>
      </ul>

      <h2>Chi Phí Tham Khảo</h2>

      <p>Dưới đây là bảng giá tham khảo cho các loại hình vận chuyển từ Hà Nội đến Sapa (cập nhật tháng 10/2025):</p>

      <h3>Xe Khách Giường Nằm</h3>
      <ul>
        <li><strong>Xe giường nằm tiêu chuẩn:</strong> 200,000 - 280,000 VNĐ</li>
        <li><strong>Xe giường nằm cao cấp:</strong> 280,000 - 350,000 VNĐ</li>
        <li><strong>Xe limousine:</strong> 400,000 - 600,000 VNĐ</li>
      </ul>

      <h3>Phương Tiện Khác</h3>
      <ul>
        <li><strong>Tàu hỏa (Hà Nội - Lào Cai):</strong> 180,000 - 500,000 VNĐ (tùy loại chỗ)</li>
        <li><strong>Xe buýt (Lào Cai - Sapa):</strong> 40,000 - 60,000 VNĐ</li>
        <li><strong>Taxi (Lào Cai - Sapa):</strong> 300,000 - 400,000 VNĐ</li>
        <li><strong>Thuê xe riêng:</strong> 1,500,000 - 2,500,000 VNĐ/chuyến</li>
      </ul>

      <blockquote>
        <p><strong>Mẹo tiết kiệm:</strong> Đặt vé khứ hồi sẽ được giảm 10-15%. Nhiều hãng xe có chương trình khuyến mãi vào các ngày trong tuần.</p>
      </blockquote>

      <h2>Thời Điểm Tốt Nhất Để Đi</h2>

      <p>Không có thời điểm "tốt nhất" tuyệt đối để đến Sapa vì mỗi mùa đều có vẻ đẹp riêng:</p>

      <h3>Tháng 3-5 (Mùa Xuân)</h3>
      <p>Thời tiết ấm áp, hoa đào, hoa mận nở rộ khắp thung lũng. Lý tưởng cho trekking và chụp ảnh.</p>

      <h3>Tháng 9-11 (Mùa Thu)</h3>
      <p>Đây là mùa lúa chín, ruộng bậc thang chuyển sang màu vàng óng tuyệt đẹp. Đây cũng là thời điểm đông khách nhất.</p>

      <h3>Tháng 12-2 (Mùa Đông)</h3>
      <p>Có thể gặp tuyết rơi (đặc biệt ở đỉnh Fansipan). Nhiệt độ có thể xuống dưới 0°C. Thích hợp cho những ai muốn trải nghiệm mùa đông.</p>

      <h3>Tháng 6-8 (Mùa Hè)</h3>
      <p>Ruộng bậc thang xanh mướt, thời tiết mát mẻ. Tuy nhiên cần lưu ý mưa nhiều hơn.</p>

      <img src="https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=1200&q=80" alt="Ruộng bậc thang mùa lúa chín" />

      <h2>Những Điều Nên Biết</h2>

      <h3>Đồ Đạc Cần Mang</h3>
      <ul>
        <li>Áo khoác ấm (bắt buộc vào mùa đông)</li>
        <li>Giày trekking hoặc giày thể thao</li>
        <li>Kem chống nắng (tia UV mạnh ở vùng núi)</li>
        <li>Mũ, khăn quàng cổ</li>
        <li>Thuốc cá nhân</li>
        <li>Áo mưa</li>
      </ul>

      <h3>Lưu Ý Khi Đi Xe Khách</h3>
      <ul>
        <li>Mùi khí thải có thể gây khó chịu trên đường núi quanh co</li>
        <li>Đường có thể bị sương mù dày đặc, ảnh hưởng thời gian di chuyển</li>
        <li>Mang ít hành lý để tiện di chuyển</li>
        <li>Không nên ăn quá no trước khi lên xe</li>
      </ul>

      <h2>Điểm Đến Gần Sapa</h2>

      <p>Ngoài Sapa, bạn có thể ghé thăm một số điểm đến khác trong khu vực:</p>

      <ul>
        <li><strong>Fansipan</strong> - Nóc nhà Đông Dương (3,143m), có thể lên bằng cáp treo</li>
        <li><strong>Thác Bạc</strong> - Thác nước đẹp cách Sapa 12km</li>
        <li><strong>Cát Cát</strong> - Bản làng H'Mông với văn hóa độc đáo</li>
        <li><strong>Hàm Rồng</strong> - Vườn hoa và điểm ngắm toàn cảnh thị trấn</li>
      </ul>

      <h2>Kết Luận</h2>

      <p>Du lịch Sapa bằng xe khách là lựa chọn tuyệt vời cho những ai muốn tiết kiệm chi phí và trải nghiệm cảnh đẹp miền Bắc một cách thoải mái nhất.</p>

      <p>Với những thông tin chi tiết trong bài viết này, hy vọng bạn sẽ có một chuyến đi Sapa thật tuyệt vời và đáng nhớ. Đừng quên chia sẻ trải nghiệm của bạn với chúng tôi nhé!</p>

      <p><strong>Chúc bạn có một chuyến đi an toàn và vui vẻ!</strong></p>

      <img src="https://images.unsplash.com/photo-1552799446-159ba9523315?w=1200&q=80" alt="Toàn cảnh thị trấn Sapa" />
    `,
    image:
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&q=80",
    category: "Hướng Dẫn Du Lịch",
    author: "Minh Anh",
    authorImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    date: "20/10/2025",
    readTime: "8 phút",
    tags: ["Sapa", "Hà Nội", "Miền Bắc", "Xe Khách"],
    views: 1523,
    likes: 89,
    comments: 12,
  };

  const relatedPosts = [
    {
      id: 2,
      title: "Top 10 Tuyến Đường Đẹp Nhất Việt Nam",
      image:
        "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=400&q=80",
      category: "Top 10",
    },
    {
      id: 3,
      title: "Kinh Nghiệm Đi Xe Khách Đường Dài",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&q=80",
      category: "Kinh Nghiệm",
    },
    {
      id: 4,
      title: "Khám Phá Đà Lạt Từ Sài Gòn",
      image:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&q=80",
      category: "Hướng Dẫn",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600">
              Trang chủ
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-blue-600">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">
              {blogPost.category}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[400px]">
        <Image
          src={blogPost.image}
          alt={blogPost.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <Badge className="mb-4 bg-blue-600 text-white">
              {blogPost.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-4xl">
              {blogPost.title}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              {blogPost.excerpt}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Author Info & Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-8 border-b">
              <div className="flex items-center gap-4">
                <Image
                  src={blogPost.authorImage}
                  alt={blogPost.author}
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    {blogPost.author}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{blogPost.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{blogPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4 mr-2" />
                  {blogPost.likes}
                </Button>
                <Button variant="outline" size="sm">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {blogPost.comments}
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {blogPost.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-sm">
                  #{tag}
                </Badge>
              ))}
            </div>

            {/* Article Content */}
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: blogPost.content }}
            />

            <style jsx>{`
              .article-content {
                max-width: 100%;
                color: #374151;
                line-height: 1.75;
              }

              .article-content :global(h2) {
                font-size: 1.875rem;
                font-weight: 700;
                color: #111827;
                margin-top: 3rem;
                margin-bottom: 1.5rem;
                padding-bottom: 0.75rem;
                border-bottom: 2px solid #e5e7eb;
              }

              .article-content :global(h3) {
                font-size: 1.5rem;
                font-weight: 700;
                color: #111827;
                margin-top: 2rem;
                margin-bottom: 1rem;
              }

              .article-content :global(p) {
                margin-bottom: 1.5rem;
                color: #374151;
                line-height: 1.75;
              }

              .article-content :global(ul),
              .article-content :global(ol) {
                margin: 1.5rem 0;
                padding-left: 1.5rem;
              }

              .article-content :global(li) {
                margin-bottom: 0.5rem;
                color: #374151;
                line-height: 1.75;
              }

              .article-content :global(strong) {
                font-weight: 700;
                color: #111827;
              }

              .article-content :global(blockquote) {
                border-left: 4px solid #3b82f6;
                padding-left: 1.5rem;
                margin: 2rem 0;
                font-style: italic;
                color: #6b7280;
                background: #f9fafb;
                padding: 1.5rem;
                border-radius: 0.5rem;
              }

              .article-content :global(blockquote p) {
                margin: 0;
              }

              .article-content :global(img) {
                width: 100%;
                height: auto;
                border-radius: 0.75rem;
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                margin: 2rem 0;
              }

              .article-content :global(a) {
                color: #3b82f6;
                text-decoration: none;
              }

              .article-content :global(a:hover) {
                text-decoration: underline;
              }

              .article-content :global(code) {
                background: #f3f4f6;
                padding: 0.25rem 0.5rem;
                border-radius: 0.25rem;
                font-size: 0.875rem;
                color: #1f2937;
              }
            `}</style>

            <Separator className="my-12" />

            {/* Share Section */}
            <div className="bg-slate-50 rounded-xl p-8 mb-12">
              <h3 className="text-xl font-bold mb-4 text-center">
                Chia sẻ bài viết này
              </h3>
              <div className="flex justify-center gap-4">
                <Button variant="outline" size="lg">
                  <Facebook className="w-5 h-5 mr-2" />
                  Facebook
                </Button>
                <Button variant="outline" size="lg">
                  <Twitter className="w-5 h-5 mr-2" />
                  Twitter
                </Button>
                <Button variant="outline" size="lg">
                  <Share2 className="w-5 h-5 mr-2" />
                  Copy Link
                </Button>
              </div>
            </div>

            {/* Author Bio */}
            <Card className="mb-12">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <Image
                    src={blogPost.authorImage}
                    alt={blogPost.author}
                    width={100}
                    height={100}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      Về tác giả: {blogPost.author}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Travel blogger và nhiếp ảnh gia, đam mê khám phá các cung
                      đường Việt Nam. Đã đi qua hơn 50 tỉnh thành bằng xe khách
                      và chia sẻ những trải nghiệm thực tế đến cộng đồng yêu du
                      lịch.
                    </p>
                    <Button variant="outline" asChild>
                      <Link href="/blog/author/minh-anh">
                        Xem tất cả bài viết{" "}
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between mb-12">
              <Button variant="outline" asChild>
                <Link href="/blog">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Quay lại Blog
                </Link>
              </Button>
              <Button asChild>
                <Link href="/search-results">Đặt Vé Xe Ngay</Link>
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Bài Viết Liên Quan
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <motion.div
                  key={post.id}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href={`/blog/${post.id}`}>
                    <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="relative h-48">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover"
                        />
                        <Badge className="absolute top-4 left-4 bg-blue-600">
                          {post.category}
                        </Badge>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-bold text-lg hover:text-blue-600 transition-colors">
                          {post.title}
                        </h3>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPostDetail;
