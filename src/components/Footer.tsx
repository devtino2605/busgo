"use client";

import { Bus, Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { supabase } from "@/integrations/supabase/client";

const Footer = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // TODO: Save to database when backend is ready
      // const { error } = await supabase
      //   .from("newsletter_subscriptions")
      //   .insert({ email });

      // if (error) {
      //   toast({
      //     title: "Lỗi",
      //     description: "Email này đã được đăng ký hoặc không hợp lệ.",
      //     variant: "destructive",
      //   });
      // } else {
      toast({
        title: "Đăng ký thành công!",
        description: "Cảm ơn bạn đã đăng ký nhận tin khuyến mãi từ BusGo.",
      });
      setEmail("");
      // }
    }
  };

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-primary mb-4">
              <Bus className="h-6 w-6" />
              <span>BusGo</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted partner for comfortable and affordable bus travel
              across the country.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@busgo.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 Transit Ave, City, State</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Liên kết</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/faq"
                  className="hover:text-primary transition-colors"
                >
                  Câu hỏi thường gặp
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="hover:text-primary transition-colors"
                >
                  Chính sách hoàn/đổi vé
                </Link>
              </li>
              <li>
                <Link
                  href="/become-partner"
                  className="hover:text-primary transition-colors font-medium text-primary"
                >
                  🤝 Trở thành đối tác
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Điều khoản & Điều kiện
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Chính sách bảo mật
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">
              Nhận tin khuyến mãi
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Đăng ký để nhận các ưu đãi độc quyền và tin tức mới nhất
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Email của bạn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" size="icon" className="flex-shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BusGo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
