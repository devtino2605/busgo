"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { ScrollAnimationWrapper } from "@/components/ScrollAnimationWrapper";

const faqs = [
  {
    question: "Làm thế nào để đặt vé xe?",
    answer:
      "Bạn chỉ cần chọn điểm đi, điểm đến, ngày khởi hành và số lượng hành khách trên trang chủ. Sau đó chọn chuyến xe phù hợp, chọn chỗ ngồi và điền thông tin hành khách để hoàn tất đặt vé.",
  },
  {
    question: "Tôi có thể hủy hoặc đổi vé đã đặt không?",
    answer:
      "Có, bạn có thể hủy hoặc đổi vé trước giờ khởi hành ít nhất 2 giờ. Vui lòng xem chi tiết chính sách hoàn/đổi vé để biết thêm thông tin về phí và quy trình.",
  },
  {
    question: "Các phương thức thanh toán nào được chấp nhận?",
    answer:
      "Chúng tôi chấp nhận thanh toán qua thẻ tín dụng/ghi nợ (Visa, Mastercard), ví điện tử (Momo, ZaloPay, VNPay) và chuyển khoản ngân hàng.",
  },
  {
    question: "Tôi có nhận được xác nhận đặt vé không?",
    answer:
      "Có, sau khi thanh toán thành công, bạn sẽ nhận được email xác nhận và mã đặt vé. Bạn cũng có thể kiểm tra chi tiết đặt vé trong mục 'Đặt vé của tôi'.",
  },
  {
    question: "Tôi cần mang theo gì khi lên xe?",
    answer:
      "Bạn cần mang theo giấy tờ tùy thân (CMND/CCCD) và mã đặt vé (có thể hiển thị trên điện thoại hoặc in ra giấy). Đối với trẻ em, cần có giấy khai sinh hoặc giấy tờ tùy thân.",
  },
  {
    question: "Hành lý được phép mang theo là bao nhiêu?",
    answer:
      "Mỗi hành khách được phép mang theo 20kg hành lý miễn phí. Hành lý vượt quá cần thanh toán phí bổ sung theo quy định của từng nhà xe.",
  },
  {
    question: "Điều gì xảy ra nếu tôi lỡ chuyến xe?",
    answer:
      "Nếu bạn lỡ chuyến xe do lý do cá nhân, vé sẽ không được hoàn tiền. Tuy nhiên, bạn có thể liên hệ với chúng tôi để được hỗ trợ đổi sang chuyến xe khác (nếu còn chỗ) với phí phụ thu.",
  },
  {
    question: "Làm thế nào để liên hệ hỗ trợ khách hàng?",
    answer:
      "Bạn có thể liên hệ với chúng tôi qua hotline: +1 (555) 123-4567, email: support@busgo.com hoặc qua tính năng live chat trên website. Đội ngũ hỗ trợ làm việc 24/7.",
  },
  {
    question: "Có ưu đãi cho khách hàng thường xuyên không?",
    answer:
      "Có! Chúng tôi có chương trình tích điểm thưởng. Mỗi lần đặt vé bạn sẽ nhận được điểm và có thể đổi lấy voucher giảm giá cho các chuyến đi tiếp theo.",
  },
  {
    question: "Xe có wifi và điều hòa không?",
    answer:
      "Hầu hết các xe trong hệ thống của chúng tôi đều được trang bị wifi miễn phí, điều hòa, ghế ngồi thoải mái và màn hình giải trí. Chi tiết tiện ích của từng xe sẽ được hiển thị khi bạn chọn chuyến.",
  },
];

const FAQ = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 px-4 bg-background">
        <div className="container mx-auto max-w-4xl">
          <ScrollAnimationWrapper animation="fade-in-down">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <HelpCircle className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Câu hỏi thường gặp
              </h1>
              <p className="text-muted-foreground text-lg">
                Tìm câu trả lời cho các thắc mắc phổ biến về dịch vụ của chúng
                tôi
              </p>
            </div>
          </ScrollAnimationWrapper>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <ScrollAnimationWrapper
                key={index}
                animation="fade-in-up"
                delay={index * 0.1}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6 transition-shadow hover:shadow-md"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold text-foreground pr-4">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </ScrollAnimationWrapper>
            ))}
          </Accordion>

          <ScrollAnimationWrapper animation="fade-in-up" delay={0.2}>
            <div className="mt-12 p-6 bg-primary/5 rounded-lg text-center">
              <h3 className="font-semibold text-lg mb-2 text-foreground">
                Không tìm thấy câu trả lời?
              </h3>
              <p className="text-muted-foreground mb-4">
                Liên hệ với đội ngũ hỗ trợ của chúng tôi, chúng tôi luôn sẵn
                sàng giúp đỡ!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+15551234567"
                  className="text-primary font-semibold hover:underline"
                >
                  📞 +1 (555) 123-4567
                </a>
                <a
                  href="mailto:support@busgo.com"
                  className="text-primary font-semibold hover:underline"
                >
                  ✉️ support@busgo.com
                </a>
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
