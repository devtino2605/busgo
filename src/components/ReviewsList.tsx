import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Star, User, Quote } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface Review {
  id: string;
  bus_company: string;
  route: string;
  rating: number;
  comment: string;
  customer_name?: string;
  travel_date?: string;
  created_at: string;
}

// Data mẫu đánh giá từ khách hàng
const sampleReviews: Review[] = [
  {
    id: "1",
    customer_name: "Nguyễn Văn An",
    bus_company: "Phương Trang",
    route: "TP.HCM → Đà Lạt",
    rating: 5,
    comment:
      "Xe rất sạch sẽ, tài xế lái xe an toàn. Nhân viên nhiệt tình. Chắc chắn sẽ quay lại đặt vé ở đây!",
    travel_date: "15/09/2025",
    created_at: "2025-09-16T10:00:00Z",
  },
  {
    id: "2",
    customer_name: "Trần Thị Bình",
    bus_company: "Hà Linh",
    route: "Hà Nội → Hải Phòng",
    rating: 5,
    comment:
      "Đặt vé online rất tiện, xe đúng giờ, ghế ngồi thoải mái. Giá cả hợp lý. Rất hài lòng!",
    travel_date: "20/09/2025",
    created_at: "2025-09-21T14:30:00Z",
  },
  {
    id: "3",
    customer_name: "Lê Minh Châu",
    bus_company: "Mai Linh Express",
    route: "Hà Nội → Sa Pa",
    rating: 4,
    comment:
      "Chuyến đi thoải mái, cảnh đẹp. Xe có wifi và nước uống miễn phí. Tuy nhiên giờ xuất phát hơi trễ 15 phút.",
    travel_date: "25/09/2025",
    created_at: "2025-09-26T09:15:00Z",
  },
  {
    id: "4",
    customer_name: "Phạm Đức Dũng",
    bus_company: "Thành Bưởi",
    route: "TP.HCM → Nha Trang",
    rating: 5,
    comment:
      "Xe giường nằm cao cấp, có màn hình riêng xem phim. Tài xế lịch sự, lái xe êm. Đáng giá tiền!",
    travel_date: "28/09/2025",
    created_at: "2025-09-29T16:45:00Z",
  },
  {
    id: "5",
    customer_name: "Hoàng Thị Em",
    bus_company: "Kumho Việt Thanh",
    route: "Đà Nẵng → Hội An",
    rating: 5,
    comment:
      "Lần đầu đi xe bus mà thấy thoải mái thế này. Xe mới, sạch sẽ, có cả USB sạc điện thoại. Tuyệt vời!",
    travel_date: "30/09/2025",
    created_at: "2025-10-01T11:20:00Z",
  },
  {
    id: "6",
    customer_name: "Vũ Quang Giang",
    bus_company: "Hoàng Long",
    route: "Hà Nội → Cát Bà",
    rating: 4,
    comment:
      "Chuyến đi tốt, giá vé hợp lý. Xe đúng giờ và đưa đón tận nơi. Chỉ mong có thêm ưu đãi cho khách quen.",
    travel_date: "02/10/2025",
    created_at: "2025-10-03T08:00:00Z",
  },
];

const ReviewsList = () => {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay for better UX
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4">
            <Skeleton className="h-20 w-full" />
          </Card>
        ))}
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Chưa có đánh giá nào
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reviews.map((review) => (
        <Card
          key={review.id}
          className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50 bg-card"
        >
          <CardContent className="p-6">
            {/* Quote Icon */}
            <div className="mb-4">
              <Quote className="h-8 w-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
            </div>

            {/* Rating Stars */}
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 transition-all ${
                    i < review.rating
                      ? "fill-yellow-400 text-yellow-400 drop-shadow-sm"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>

            {/* Comment */}
            <p className="text-sm text-foreground leading-relaxed mb-4 line-clamp-4 italic">
              "{review.comment}"
            </p>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-4" />

            {/* Customer Info */}
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {review.customer_name ? (
                    review.customer_name.charAt(0).toUpperCase()
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-foreground truncate">
                  {review.customer_name || "Khách hàng"}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {review.route}
                </p>
              </div>
            </div>

            {/* Bus Company Badge */}
            <div className="mt-4 pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {review.bus_company}
                </span>
                {review.travel_date && (
                  <span className="text-xs text-muted-foreground">
                    {review.travel_date}
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ReviewsList;
