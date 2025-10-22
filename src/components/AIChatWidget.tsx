"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface Message {
  id: string;
  message: string;
  isFromAI: boolean;
  timestamp: Date;
  sender?: string;
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      message:
        "👋 Xin chào! Tôi là AI Assistant của BusGo. Tôi có thể giúp gì cho bạn?",
      isFromAI: true,
      timestamp: new Date(),
      sender: "AI Bot",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Temporary AI response logic - will be replaced with real API later
  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("tuyến") || lowerMessage.includes("route")) {
      return "🚌 Hiện tại BusGo phục vụ các tuyến phổ biến: Hà Nội - Hải Phòng, TP.HCM - Đà Lạt, Hà Nội - Sapa, và nhiều tuyến khác. Bạn muốn tìm tuyến nào cụ thể?";
    }

    if (lowerMessage.includes("giá") || lowerMessage.includes("tiền")) {
      return "💰 Giá vé dao động từ 150.000đ - 500.000đ tùy theo tuyến đường và loại xe. Bạn có thể nhập điểm đi và điểm đến để xem giá chính xác nhất!";
    }

    if (lowerMessage.includes("đặt vé") || lowerMessage.includes("book")) {
      return "📱 Để đặt vé, bạn chỉ cần:\n1. Chọn điểm đi và điểm đến\n2. Chọn ngày giờ khởi hành\n3. Chọn ghế ngồi\n4. Điền thông tin và thanh toán\nRất đơn giản! Bạn cần hỗ trợ bước nào không?";
    }

    if (
      lowerMessage.includes("thanh toán") ||
      lowerMessage.includes("payment")
    ) {
      return "💳 Chúng tôi chấp nhận nhiều hình thức thanh toán:\n- Thẻ ATM/Visa/Mastercard\n- Ví điện tử (MoMo, ZaloPay, VNPay)\n- Chuyển khoản ngân hàng\n- Thanh toán tại quầy";
    }

    if (lowerMessage.includes("hủy") || lowerMessage.includes("cancel")) {
      return "🔄 Chính sách hủy vé:\n- Hủy trước 24h: Hoàn 80% giá vé\n- Hủy trước 12h: Hoàn 50% giá vé\n- Hủy trong 12h: Không hoàn tiền\nVui lòng liên hệ hotline để được hỗ trợ hủy vé.";
    }

    if (
      lowerMessage.includes("khuyến mãi") ||
      lowerMessage.includes("giảm giá")
    ) {
      return "🎁 Chương trình khuyến mãi hiện tại:\n- Giảm 15% cho lần đầu đặt vé\n- Giảm 10% cho khách hàng thân thiết\n- Ưu đãi đặc biệt vào cuối tuần\nMã giảm giá: BUSGO2025";
    }

    if (lowerMessage.includes("liên hệ") || lowerMessage.includes("hotline")) {
      return "📞 Liên hệ với chúng tôi:\n- Hotline: 1900-xxxx (24/7)\n- Email: support@busgo.vn\n- Hoặc chat trực tiếp với nhân viên qua cửa sổ Live Chat màu xanh bên cạnh";
    }

    // Default responses
    const defaultResponses = [
      "🤔 Tôi hiểu bạn đang hỏi về " +
        userMessage +
        ". Bạn có thể cho tôi biết thêm chi tiết không?",
      "Để tôi giúp bạn tốt hơn, bạn có thể hỏi về: giá vé, tuyến đường, đặt vé, thanh toán, hoặc khuyến mãi nhé!",
      "Xin lỗi, tôi chưa hiểu rõ câu hỏi của bạn. Bạn có thể diễn đạt lại hoặc chọn một trong các câu hỏi nhanh bên dưới không?",
    ];

    return defaultResponses[
      Math.floor(Math.random() * defaultResponses.length)
    ];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      message: inputMessage,
      isFromAI: false,
      timestamp: new Date(),
      sender: "Bạn",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        message: generateAIResponse(inputMessage),
        isFromAI: true,
        timestamp: new Date(),
        sender: "AI Bot",
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const quickReplies = [
    "Tìm tuyến xe",
    "Bảng giá vé",
    "Cách đặt vé",
    "Khuyến mãi hiện tại",
  ];

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply);
  };

  return (
    <>
      {/* Chat Toggle Button - Left side */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-26 right-6 rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-transform z-50 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          size="icon"
        >
          <Bot className="h-6 w-6 text-white group-hover:scale-110 transition-transform" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-green-500 border-2 border-white">
            <span className="text-[10px]">AI</span>
          </Badge>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-2xl flex flex-col z-50 border-2 border-purple-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-white">
                <AvatarFallback className="bg-purple-700 text-white">
                  <Bot className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">AI Assistant</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-purple-100">Online 24/7</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="hover:bg-purple-700 text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-purple-50 to-white">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${
                  msg.isFromAI ? "justify-start" : "justify-end"
                }`}
              >
                {msg.isFromAI && (
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    msg.isFromAI
                      ? "bg-white border border-purple-200 text-gray-800 rounded-tl-none"
                      : "bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-tr-none"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.message}</p>
                  <span
                    className={`text-xs mt-1 block ${
                      msg.isFromAI ? "text-gray-400" : "text-purple-100"
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 justify-start">
                <Avatar className="h-8 w-8 mt-1">
                  <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-white border border-purple-200 rounded-2xl rounded-tl-none px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 flex gap-2 flex-wrap border-t bg-purple-50/50">
            {quickReplies.map((reply) => (
              <Button
                key={reply}
                variant="outline"
                size="sm"
                onClick={() => handleQuickReply(reply)}
                className="text-xs border-purple-300 text-purple-700 hover:bg-purple-100"
              >
                {reply}
              </Button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white rounded-b-lg">
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Nhập câu hỏi của bạn..."
                className="flex-1 border-purple-300 focus:border-purple-500 focus:ring-purple-500"
              />
              <Button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
