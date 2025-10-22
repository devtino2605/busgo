import { Users, Bus, MapPin, Award } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500,000+",
    label: "Khách hàng tin dùng"
  },
  {
    icon: Bus,
    value: "1,200+",
    label: "Chuyến xe mỗi ngày"
  },
  {
    icon: MapPin,
    value: "150+",
    label: "Tuyến đường phủ sóng"
  },
  {
    icon: Award,
    value: "98%",
    label: "Đánh giá hài lòng"
  }
];

const StatsSection = () => {
  return (
    <section className="py-12 px-4 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
