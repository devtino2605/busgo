import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import { Tag, Gift, Percent } from "lucide-react";

const promotions = [
  {
    id: 1,
    title: "Giảm 20% cho chuyến đi đầu tiên",
    description:
      "Đặt vé ngay hôm nay và nhận ngay ưu đãi dành cho khách hàng mới",
    code: "NEW20",
    icon: Tag,
    gradient: "from-accent/20 to-primary/20",
    condition: "Khách hàng mới • Đơn từ 200K",
  },
  {
    id: 2,
    title: "Tặng 100 điểm thưởng",
    description: "Đăng ký thành viên và nhận ngay 100 điểm để đổi quà",
    code: "MEMBER100",
    icon: Gift,
    gradient: "from-success/20 to-primary/20",
    condition: "Xem quảng cáo 30s +50 điểm",
  },
  {
    id: 3,
    title: "Flash Sale cuối tuần",
    description: "Giảm tới 30% cho các tuyến hot vào thứ 7 và chủ nhật",
    code: "WEEKEND30",
    icon: Percent,
    gradient: "from-primary/20 to-accent/20",
    condition: "Có hạn: 100 mã/ngày",
  },
  {
    id: 4,
    title: "Flash Sale cuối tháng",
    description: "Giảm tới 30% cho các tuyến hot vào cuối tháng",
    code: "MONTHEND30",
    icon: Percent,
    gradient: "from-primary/20 to-accent/20",
    condition: "Có hạn: 100 mã/ngày",
  },
];

const PromotionalBanner = () => {
  return (
    <section className="py-8 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-foreground">
          🎉 Ưu đãi đặc biệt dành cho bạn
        </h2>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-5xl mx-auto"
        >
          <CarouselContent>
            {promotions.map((promo) => (
              <CarouselItem
                key={promo.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <Card
                    className={`h-full border-2 hover:shadow-lg transition-all duration-300 bg-gradient-to-br ${promo.gradient}`}
                  >
                    <CardContent className="p-6 h-full flex flex-col min-h-[240px]">
                      <div className="flex items-start pb-4 gap-4 h-full">
                        <div className="p-3 bg-primary/10 rounded-full flex-shrink-0">
                          <promo.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1 flex flex-col h-full">
                          <h3 className="font-bold text-lg mb-2 text-foreground">
                            {promo.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {promo.description}
                          </p>
                          {promo.condition && (
                            <div className="text-xs text-muted-foreground italic mb-3">
                              {promo.condition}
                            </div>
                          )}
                          <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-md text-sm font-semibold self-start mt-auto">
                            Mã: {promo.code}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default PromotionalBanner;
