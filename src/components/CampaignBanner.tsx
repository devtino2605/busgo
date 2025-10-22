import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { X, Gift, Sparkles, Ticket, Clock } from "lucide-react";

const campaigns = [
  {
    id: 1,
    title: "🎊 Chào mừng khách hàng mới!",
    subtitle: "Giảm ngay 20% cho chuyến đi đầu tiên",
    description:
      "Đăng ký ngay hôm nay và nhận mã giảm giá 20% cho lần đặt vé đầu tiên. Áp dụng cho tất cả các tuyến đường.",
    code: "NEW20",
    gradient: "from-blue-500 to-purple-600",
    icon: Gift,
    validUntil: "31/12/2025",
    highlight: "Ưu đãi độc quyền",
  },
  {
    id: 2,
    title: "⚡ Flash Sale Cuối Tuần",
    subtitle: "Giảm tới 30% cho các tuyến hot",
    description:
      "Đặt vé vào thứ 7 và chủ nhật để nhận ưu đãi lên tới 30%. Số lượng có hạn, nhanh tay đặt ngay!",
    code: "WEEKEND30",
    gradient: "from-orange-500 to-pink-600",
    icon: Sparkles,
    validUntil: "Mỗi cuối tuần",
    highlight: "Có hạn",
  },
  {
    id: 3,
    title: "🎁 Tích điểm - Đổi quà",
    subtitle: "Tặng ngay 100 điểm khi đăng ký",
    description:
      "Trở thành thành viên BusGo và nhận 100 điểm thưởng. Tích điểm để đổi vé miễn phí và nhiều quà tặng hấp dẫn khác.",
    code: "MEMBER100",
    gradient: "from-green-500 to-teal-600",
    icon: Ticket,
    validUntil: "Vĩnh viễn",
    highlight: "Thành viên mới",
  },
];

const CampaignBanner = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Kiểm tra xem đã hiển thị popup chưa trong session này
    const hasShownPopup = sessionStorage.getItem("hasShownCampaignBanner");

    if (!hasShownPopup) {
      // Delay 1 giây để trang load xong
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem("hasShownCampaignBanner", "true");
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-none">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 z-50 rounded-full bg-white/90 hover:bg-white"
          onClick={handleClose}
        >
          <X className="h-4 w-4" />
        </Button>

        <DialogHeader className="sr-only">
          <DialogTitle>Chương trình khuyến mãi</DialogTitle>
          <DialogDescription>
            Các chương trình ưu đãi đặc biệt dành cho bạn
          </DialogDescription>
        </DialogHeader>

        <Carousel className="w-full">
          <CarouselContent>
            {campaigns.map((campaign) => {
              const IconComponent = campaign.icon;
              return (
                <CarouselItem key={campaign.id}>
                  <div
                    className={`relative bg-gradient-to-br ${campaign.gradient} text-white p-8 min-h-[400px] flex flex-col justify-between`}
                  >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl" />
                      <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl" />
                    </div>

                    <div className="relative z-10">
                      {/* Badge */}
                      <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">
                        <Clock className="h-3 w-3 mr-1" />
                        {campaign.highlight}
                      </Badge>

                      {/* Icon */}
                      <div className="mb-6 inline-block p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                        <IconComponent className="h-12 w-12" />
                      </div>

                      {/* Content */}
                      <h2 className="text-3xl md:text-4xl font-bold mb-2">
                        {campaign.title}
                      </h2>
                      <p className="text-xl md:text-2xl font-semibold mb-4 text-white/90">
                        {campaign.subtitle}
                      </p>
                      <p className="text-base text-white/80 mb-6 leading-relaxed">
                        {campaign.description}
                      </p>

                      {/* Code Section */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex-1">
                          <div className="text-sm text-white/70 mb-1">
                            Mã khuyến mãi
                          </div>
                          <div className="bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-lg px-4 py-3 inline-block">
                            <code className="text-2xl font-bold tracking-wider">
                              {campaign.code}
                            </code>
                          </div>
                        </div>
                        <Button
                          className="bg-white text-gray-900 hover:bg-white/90 font-semibold px-6"
                          onClick={handleClose}
                        >
                          Sử dụng ngay
                        </Button>
                      </div>

                      {/* Valid Until */}
                      <div className="text-sm text-white/70">
                        Có hiệu lực đến: {campaign.validUntil}
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute bottom-0 right-0 opacity-20">
                      <svg
                        width="200"
                        height="200"
                        viewBox="0 0 200 200"
                        fill="none"
                      >
                        <circle cx="150" cy="150" r="100" fill="white" />
                      </svg>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-white/90 hover:bg-white" />
          <CarouselNext className="right-2 bg-white/90 hover:bg-white" />
        </Carousel>

        {/* Indicator Dots */}
        <div className="flex justify-center gap-2 py-4 bg-white">
          {campaigns.map((_, index) => (
            <div key={index} className="w-2 h-2 rounded-full bg-gray-300" />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CampaignBanner;
