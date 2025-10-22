"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Clock, Ban, CheckCircle } from "lucide-react";
import { ScrollAnimationWrapper } from "@/components/ScrollAnimationWrapper";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <ScrollAnimationWrapper animation="fade-in-down">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Chính sách hoàn/đổi vé
              </h1>
              <p className="text-muted-foreground text-lg">
                Quyền lợi và điều khoản khi hủy hoặc đổi vé xe của bạn
              </p>
            </div>
          </ScrollAnimationWrapper>

          <div className="space-y-6">
            <ScrollAnimationWrapper animation="fade-in-up" delay={0.1}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Thời gian hủy/đổi vé
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-4 p-4 bg-success/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Hủy trước 24 giờ
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Hoàn 90% giá trị vé (trừ phí xử lý 10%)
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 bg-primary/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Hủy từ 12-24 giờ trước
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Hoàn 70% giá trị vé (trừ phí xử lý 30%)
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 bg-accent/10 rounded-lg">
                    <Clock className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Hủy từ 2-12 giờ trước
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Hoàn 50% giá trị vé (trừ phí xử lý 50%)
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 bg-destructive/10 rounded-lg">
                    <Ban className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Hủy dưới 2 giờ trước
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Không được hoàn tiền
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-in-up" delay={0.2}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle>Quy trình hoàn tiền</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-semibold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Yêu cầu hủy vé
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Truy cập mục Đặt vé của tôi và chọn Hủy vé cho
                        chuyến đi cần hủy
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-semibold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Xác nhận hủy
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Hệ thống sẽ tính toán và hiển thị số tiền được hoàn. Xác
                        nhận để tiếp tục
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full font-semibold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-foreground">
                        Nhận tiền hoàn
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Tiền sẽ được hoàn về tài khoản/phương thức thanh toán
                        ban đầu trong vòng 5-7 ngày làm việc
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-in-up" delay={0.3}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle>Chính sách đổi vé</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Bạn có thể đổi sang chuyến xe khác (cùng tuyến hoặc khác
                    tuyến) với các điều kiện sau:
                  </p>

                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span>
                        Đổi vé trước ít nhất 2 giờ so với giờ khởi hành
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span>Chuyến mới phải còn chỗ trống</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span>Phí đổi vé: 20,000đ/vé</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span>
                        Nếu chuyến mới có giá cao hơn, bạn cần thanh toán phần
                        chênh lệch
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span>
                        Nếu chuyến mới có giá thấp hơn, không được hoàn phần
                        chênh lệch
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-in-up" delay={0.4}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle>Lưu ý quan trọng</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                    <p className="text-sm text-foreground">
                      <strong>Vé khuyến mãi:</strong> Một số vé đặc biệt hoặc vé
                      khuyến mãi có thể có chính sách hoàn/đổi khác. Vui lòng
                      kiểm tra kỹ điều khoản trước khi đặt vé.
                    </p>
                  </div>

                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <p className="text-sm text-foreground">
                      <strong>Hoàn tiền do lỗi nhà xe:</strong> Nếu chuyến xe bị
                      hủy hoặc thay đổi do lỗi từ phía nhà xe, bạn sẽ được hoàn
                      100% giá trị vé hoặc đổi sang chuyến khác miễn phí.
                    </p>
                  </div>

                  <div className="p-4 bg-muted border border-border rounded-lg">
                    <p className="text-sm text-foreground">
                      <strong>Hỗ trợ:</strong> Nếu có bất kỳ thắc mắc nào về
                      chính sách hoàn/đổi vé, vui lòng liên hệ hotline: +1 (555)
                      123-4567 hoặc email: support@busgo.com
                    </p>
                  </div>
                </CardContent>
              </Card>
            </ScrollAnimationWrapper>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
