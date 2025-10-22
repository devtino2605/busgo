import { Shield, Award, Clock, HeadphonesIcon } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "Thanh toán an toàn 100%",
    description: "Mã hóa SSL, bảo mật thông tin",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Award,
    title: "Cam kết hoàn tiền",
    description: "Hoàn 100% nếu xe không khởi hành",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Clock,
    title: "Đặt vé nhanh chóng",
    description: "Chỉ mất 30 giây",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: HeadphonesIcon,
    title: "Hỗ trợ 24/7",
    description: "Luôn sẵn sàng hỗ trợ bạn",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
];

const TrustIndicators = () => {
  return (
    <section className="py-12 px-4 bg-background border-y border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-xl hover:shadow-lg transition-all duration-300 group bg-card border border-transparent hover:border-primary/20"
              >
                <div
                  className={`${feature.bgColor} p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                >
                  <IconComponent className={`w-6 h-6 ${feature.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base">
                    {feature.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
