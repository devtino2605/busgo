"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, User, Headphones } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

interface Message {
  id: string;
  message: string;
  isFromSupport: boolean;
  timestamp: Date;
  sender?: string;
}

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Welcome message khi mở chat
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        addSupportMessage(
          "Xin chào! Tôi là trợ lý ảo của BusGo. Bạn cần hỗ trợ gì không? 😊"
        );
      }, 500);
    }
  }, [isOpen]);

  const addSupportMessage = (text: string, sender = "BusGo Support") => {
    const newMessage: Message = {
      id: Date.now().toString(),
      message: text,
      isFromSupport: true,
      timestamp: new Date(),
      sender,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      message: message.trim(),
      isFromSupport: false,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    // Simulate typing
    setIsTyping(true);

    // Auto reply (có thể thay bằng API call thực tế)
    setTimeout(() => {
      setIsTyping(false);

      // Simple auto-response logic
      const msg = userMessage.message.toLowerCase();
      let response = "";

      if (msg.includes("giá") || msg.includes("vé")) {
        response =
          "Giá vé phụ thuộc vào tuyến đường và loại xe. Bạn có thể tìm kiếm và xem giá vé trực tiếp trên trang chủ. Bạn muốn đi tuyến nào ạ?";
      } else if (msg.includes("đặt vé") || msg.includes("booking")) {
        response =
          "Để đặt vé, bạn vui lòng:\n1. Chọn điểm đi và điểm đến\n2. Chọn ngày giờ\n3. Chọn số lượng ghế\n4. Điền thông tin và thanh toán\n\nBạn cần hỗ trợ thêm không ạ?";
      } else if (msg.includes("hủy vé") || msg.includes("hoàn tiền")) {
        response =
          "Chính sách hủy vé:\n- Hủy trước 24h: Hoàn 90%\n- Hủy trước 12h: Hoàn 70%\n- Hủy trước 6h: Hoàn 50%\n\nBạn cần hủy vé không ạ?";
      } else if (msg.includes("thanh toán")) {
        response =
          "Chúng tôi chấp nhận các hình thức thanh toán:\n- Thẻ ATM/Visa/Mastercard\n- Ví điện tử (Momo, ZaloPay)\n- Chuyển khoản ngân hàng\n\nBạn gặp vấn đề gì với thanh toán không?";
      } else if (
        msg.includes("xin chào") ||
        msg.includes("hello") ||
        msg.includes("hi")
      ) {
        response = "Xin chào bạn! Tôi có thể giúp gì cho bạn hôm nay? 😊";
      } else {
        response =
          "Cảm ơn bạn đã liên hệ! Tôi đã ghi nhận câu hỏi của bạn. Nhân viên tư vấn sẽ phản hồi trong ít phút. Hoặc bạn có thể gọi hotline: 1900-xxxx để được hỗ trợ ngay.";
      }

      addSupportMessage(response);
    }, 1500);
  };

  return (
    <>
      {/* Chat Button - Floating */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-2xl hover:scale-110 transition-transform z-50 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          size="icon"
        >
          <MessageCircle className="w-7 h-7 animate-pulse" />
          <Badge className="absolute -top-1 -right-1 bg-red-500 text-white px-2">
            1
          </Badge>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[600px] flex flex-col shadow-2xl z-50 overflow-hidden border-2">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Avatar className="border-2 border-white">
                  <AvatarImage src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" />
                  <AvatarFallback className="bg-blue-500">
                    <Headphones className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-lg">BusGo Support</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-100">Trực tuyến</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.isFromSupport ? "justify-start" : "justify-end"
                } animate-fade-in`}
              >
                <div
                  className={`max-w-[75%] ${
                    msg.isFromSupport ? "order-2" : ""
                  }`}
                >
                  {msg.isFromSupport && (
                    <div className="flex items-center gap-2 mb-1 ml-2">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                          CS
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500 font-medium">
                        {msg.sender}
                      </span>
                    </div>
                  )}
                  <div
                    className={`p-3 rounded-2xl shadow-sm ${
                      msg.isFromSupport
                        ? "bg-white text-gray-800 rounded-tl-none"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-tr-none"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">
                      {msg.message}
                    </p>
                  </div>
                  <div
                    className={`text-xs text-gray-400 mt-1 ${
                      msg.isFromSupport ? "ml-2" : "mr-2 text-right"
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 bg-white border-t">
              <p className="text-xs text-gray-500 mb-2">Câu hỏi thường gặp:</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setMessage("Giá vé như thế nào?")}
                >
                  💰 Giá vé
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setMessage("Làm sao để đặt vé?")}
                >
                  🎫 Đặt vé
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setMessage("Chính sách hủy vé?")}
                >
                  ↩️ Hủy vé
                </Button>
              </div>
            </div>
          )}

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-4 bg-white border-t">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Nhập tin nhắn..."
                className="flex-1 rounded-full border-2 focus:border-blue-500"
                disabled={isTyping}
              />
              <Button
                type="submit"
                size="icon"
                className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                disabled={isTyping || !message.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Chúng tôi thường phản hồi trong vài phút ⚡
            </p>
          </form>
        </Card>
      )}
    </>
  );
};

export default LiveChat;
