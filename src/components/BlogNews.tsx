import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, TrendingUp } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Top 10 địa điểm du lịch hot nhất mùa hè 2025",
    excerpt:
      "Khám phá những điểm đến tuyệt vời cho kỳ nghỉ hè của bạn với những trải nghiệm độc đáo và đáng nhớ.",
    category: "Du lịch",
    date: "15 Tháng 9, 2025",
    readTime: "5 phút đọc",
    image: "🏖️",
    gradient: "from-blue-500 to-cyan-500",
    views: "2.5K",
  },
  {
    id: 2,
    title: "Bí quyết đặt vé xe khách tiết kiệm và hiệu quả",
    excerpt:
      "Chia sẻ những mẹo nhỏ giúp bạn tiết kiệm chi phí khi đặt vé xe khách online và có chuyến đi thoải mái nhất.",
    category: "Mẹo hay",
    date: "10 Tháng 9, 2025",
    readTime: "4 phút đọc",
    image: "💡",
    gradient: "from-amber-500 to-orange-500",
    views: "3.2K",
  },
  {
    id: 3,
    title: "Khuyến mãi lớn nhất năm - Giảm đến 40%",
    excerpt:
      "Chương trình khuyến mãi đặc biệt dành cho khách hàng thân thiết với ưu đãi cực khủng trong tháng 10.",
    category: "Khuyến mãi",
    date: "5 Tháng 10, 2025",
    readTime: "3 phút đọc",
    image: "🎉",
    gradient: "from-pink-500 to-rose-500",
    views: "5.1K",
  },
  {
    id: 4,
    title: "Hướng dẫn chọn ghế xe tốt nhất cho chuyến đi dài",
    excerpt:
      "Tìm hiểu cách chọn vị trí ghế phù hợp để có trải nghiệm thoải mái nhất trong suốt hành trình.",
    category: "Hướng dẫn",
    date: "1 Tháng 10, 2025",
    readTime: "6 phút đọc",
    image: "🪑",
    gradient: "from-purple-500 to-indigo-500",
    views: "1.8K",
  },
];

const BlogNews = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-1 text-sm border-primary/50"
          >
            <TrendingUp className="w-3 h-3 mr-2" />
            Cập nhật mới nhất
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Tin tức &
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {" "}
              Bài viết{" "}
            </span>
            hữu ích
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cập nhật tin tức mới nhất, mẹo du lịch và khuyến mãi hấp dẫn
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {blogPosts.map((post, index) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card
                className="group relative overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 hover:border-primary/50 bg-card cursor-pointer h-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image/Icon Section */}
                <div
                  className={`relative h-40 bg-gradient-to-br ${post.gradient} flex items-center justify-center overflow-hidden`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full blur-2xl" />
                  </div>

                  {/* Large Emoji Icon */}
                  <div className="relative text-7xl transform group-hover:scale-110 transition-transform duration-500">
                    {post.image}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/90 text-gray-900 hover:bg-white font-semibold">
                      {post.category}
                    </Badge>
                  </div>

                  {/* Views Badge */}
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant="secondary"
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                    >
                      👁️ {post.views}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-5">
                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors min-h-[56px]">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4 pt-3 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                  >
                    Đọc thêm
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>

                {/* Gradient Overlay on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}
                />
              </Card>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="px-8 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
            asChild
          >
            <Link href="/blog">
              Xem tất cả bài viết
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogNews;
