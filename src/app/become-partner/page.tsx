"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  HandshakeIcon,
  TrendingUp,
  Users,
  Shield,
  CreditCard,
  BarChart3,
  Headphones,
  CheckCircle,
  Star,
  Upload,
  FileText,
  Building2,
  Phone,
  Mail,
  MapPin,
  Bus,
  Award,
} from "lucide-react";
import { toast } from "sonner";

export default function BecomePartner() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    // Thông tin công ty
    companyName: "",
    businessLicense: "",
    taxCode: "",
    yearEstablished: "",
    companyType: "",

    // Thông tin liên hệ
    contactPerson: "",
    position: "",
    email: "",
    phone: "",
    address: "",
    city: "",

    // Thông tin xe
    totalBuses: "",
    busTypes: [] as string[],
    routes: "",
    averageTripsPerDay: "",

    // Giấy tờ
    hasBusinessLicense: false,
    hasTransportLicense: false,
    hasInsurance: false,

    // Mô tả
    description: "",
    experience: "",

    // Điều khoản
    agreeTerms: false,
    agreePolicy: false,
  });

  const [uploadedFiles, setUploadedFiles] = useState<{
    [key: string]: File | null;
  }>({
    businessLicense: null,
    transportLicense: null,
    insurance: null,
    companyPhoto: null,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData({ ...formData, [name]: checked });
  };

  const handleBusTypeToggle = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      busTypes: prev.busTypes.includes(type)
        ? prev.busTypes.filter((t) => t !== type)
        : [...prev.busTypes, type],
    }));
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    fileType: string
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFiles({ ...uploadedFiles, [fileType]: file });
      toast.success(`Đã tải lên ${file.name}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    if (!formData.companyName || !formData.email || !formData.phone) {
      toast.error("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    if (!formData.agreeTerms || !formData.agreePolicy) {
      toast.error("Vui lòng đồng ý với điều khoản và chính sách");
      return;
    }

    // TODO: Submit to API
    console.log("Form data:", formData);
    console.log("Uploaded files:", uploadedFiles);

    toast.success(
      "Đã gửi đăng ký thành công! Chúng tôi sẽ liên hệ với bạn trong vòng 24-48h."
    );

    // Redirect after 2s
    setTimeout(() => {
      router.push("/");
    }, 2000);
  };

  const benefits = [
    {
      icon: TrendingUp,
      title: "Tăng doanh thu",
      description: "Tiếp cận hàng triệu khách hàng tiềm năng trên toàn quốc",
    },
    {
      icon: Users,
      title: "Quản lý dễ dàng",
      description:
        "Hệ thống quản lý hiện đại, theo dõi vé và doanh thu realtime",
    },
    {
      icon: CreditCard,
      title: "Thanh toán nhanh",
      description: "Rút tiền linh hoạt, thanh toán tự động hàng tuần",
    },
    {
      icon: BarChart3,
      title: "Phân tích chi tiết",
      description: "Báo cáo doanh thu, thống kê khách hàng đầy đủ",
    },
    {
      icon: Headphones,
      title: "Hỗ trợ 24/7",
      description: "Đội ngũ chăm sóc khách hàng chuyên nghiệp luôn sẵn sàng",
    },
    {
      icon: Shield,
      title: "An toàn & Bảo mật",
      description: "Bảo vệ thông tin, giao dịch an toàn với công nghệ mã hóa",
    },
  ];

  const requirements = [
    "Giấy phép kinh doanh vận tải hợp lệ",
    "Đội xe từ 5 xe trở lên (hoặc cam kết mở rộng)",
    "Bảo hiểm trách nhiệm dân sự đầy đủ",
    "Tài xế có bằng lái phù hợp và kinh nghiệm",
    "Cam kết chất lượng dịch vụ và an toàn",
  ];

  const busTypeOptions = [
    "Ghế ngồi",
    "Giường nằm",
    "Giường nằm VIP",
    "Limousine",
    "Xe khách 16 chỗ",
    "Xe khách 29 chỗ",
    "Xe khách 45 chỗ",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/20">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary via-blue-600 to-purple-700 text-white py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <HandshakeIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Đăng ký đối tác</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Trở thành Đối tác của BusGo
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Mở rộng kinh doanh, tăng doanh thu với nền tảng đặt vé xe khách
              hàng đầu Việt Nam
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>Miễn phí đăng ký</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>Hoa hồng cạnh tranh</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>Hỗ trợ 24/7</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 px-4 bg-card border-y">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  500+
                </div>
                <div className="text-sm text-muted-foreground">
                  Nhà xe đối tác
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  2M+
                </div>
                <div className="text-sm text-muted-foreground">
                  Vé bán/tháng
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  98%
                </div>
                <div className="text-sm text-muted-foreground">
                  Đối tác hài lòng
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  63
                </div>
                <div className="text-sm text-muted-foreground">Tỉnh thành</div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Lợi ích khi trở thành đối tác
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Tham gia mạng lưới đối tác lớn nhất Việt Nam và nhận được nhiều
                ưu đãi hấp dẫn
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="border-2 hover:border-primary/50 transition-all hover:shadow-lg"
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Yêu cầu đối tác</h2>
              <p className="text-muted-foreground">
                Để đảm bảo chất lượng dịch vụ tốt nhất cho khách hàng
              </p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {requirements.map((req, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <p className="text-foreground">{req}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Registration Form */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Đăng ký ngay</h2>
              <p className="text-muted-foreground">
                Điền thông tin để chúng tôi liên hệ tư vấn và hỗ trợ bạn
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <Card>
                <CardContent className="pt-6 space-y-8">
                  {/* Thông tin công ty */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Building2 className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">
                        Thông tin công ty
                      </h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="companyName">
                          Tên công ty <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="companyName"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          placeholder="VD: Công ty TNHH Vận tải ABC"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="businessLicense">
                          Số giấy phép kinh doanh{" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="businessLicense"
                          name="businessLicense"
                          value={formData.businessLicense}
                          onChange={handleInputChange}
                          placeholder="VD: 0123456789"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="taxCode">Mã số thuế</Label>
                        <Input
                          id="taxCode"
                          name="taxCode"
                          value={formData.taxCode}
                          onChange={handleInputChange}
                          placeholder="VD: 0123456789"
                        />
                      </div>
                      <div>
                        <Label htmlFor="yearEstablished">Năm thành lập</Label>
                        <Input
                          id="yearEstablished"
                          name="yearEstablished"
                          type="number"
                          value={formData.yearEstablished}
                          onChange={handleInputChange}
                          placeholder="VD: 2020"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="companyType">Loại hình công ty</Label>
                        <Select
                          value={formData.companyType}
                          onValueChange={(value) =>
                            handleSelectChange("companyType", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn loại hình" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ltd">Công ty TNHH</SelectItem>
                            <SelectItem value="joint-stock">
                              Công ty Cổ phần
                            </SelectItem>
                            <SelectItem value="private">
                              Doanh nghiệp tư nhân
                            </SelectItem>
                            <SelectItem value="cooperative">
                              Hợp tác xã
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Thông tin liên hệ */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Phone className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">
                        Thông tin liên hệ
                      </h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="contactPerson">
                          Người liên hệ <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="contactPerson"
                          name="contactPerson"
                          value={formData.contactPerson}
                          onChange={handleInputChange}
                          placeholder="VD: Nguyễn Văn A"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="position">Chức vụ</Label>
                        <Input
                          id="position"
                          name="position"
                          value={formData.position}
                          onChange={handleInputChange}
                          placeholder="VD: Giám đốc"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">
                          Email <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="VD: contact@company.com"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">
                          Số điện thoại <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="VD: 0912345678"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address">Địa chỉ công ty</Label>
                        <Input
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="VD: Số 123, Đường ABC, Quận XYZ"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city">Tỉnh/Thành phố</Label>
                        <Select
                          value={formData.city}
                          onValueChange={(value) =>
                            handleSelectChange("city", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn tỉnh/thành phố" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hanoi">Hà Nội</SelectItem>
                            <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                            <SelectItem value="danang">Đà Nẵng</SelectItem>
                            <SelectItem value="haiphong">Hải Phòng</SelectItem>
                            <SelectItem value="cantho">Cần Thơ</SelectItem>
                            <SelectItem value="other">Khác</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Thông tin xe */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Bus className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">Thông tin xe</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="totalBuses">
                          Tổng số xe <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="totalBuses"
                          name="totalBuses"
                          type="number"
                          value={formData.totalBuses}
                          onChange={handleInputChange}
                          placeholder="VD: 10"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="averageTripsPerDay">
                          Số chuyến/ngày trung bình
                        </Label>
                        <Input
                          id="averageTripsPerDay"
                          name="averageTripsPerDay"
                          type="number"
                          value={formData.averageTripsPerDay}
                          onChange={handleInputChange}
                          placeholder="VD: 20"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Loại xe (chọn nhiều)</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                          {busTypeOptions.map((type) => (
                            <div
                              key={type}
                              onClick={() => handleBusTypeToggle(type)}
                              className={`cursor-pointer border-2 rounded-lg p-3 text-sm text-center transition-all ${
                                formData.busTypes.includes(type)
                                  ? "border-primary bg-primary/10 font-medium"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              {type}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="routes">
                          Các tuyến đường hoạt động
                        </Label>
                        <Textarea
                          id="routes"
                          name="routes"
                          value={formData.routes}
                          onChange={handleInputChange}
                          placeholder="VD: Hà Nội - Hải Phòng, Hà Nội - Đà Nẵng, TP.HCM - Đà Lạt..."
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Giấy tờ */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <FileText className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">
                        Giấy tờ & Tài liệu
                      </h3>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="hasBusinessLicense"
                          checked={formData.hasBusinessLicense}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "hasBusinessLicense",
                              checked as boolean
                            )
                          }
                        />
                        <label
                          htmlFor="hasBusinessLicense"
                          className="text-sm font-medium cursor-pointer"
                        >
                          Có giấy phép kinh doanh vận tải hợp lệ
                        </label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="hasTransportLicense"
                          checked={formData.hasTransportLicense}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "hasTransportLicense",
                              checked as boolean
                            )
                          }
                        />
                        <label
                          htmlFor="hasTransportLicense"
                          className="text-sm font-medium cursor-pointer"
                        >
                          Có giấy phép vận tải hành khách
                        </label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="hasInsurance"
                          checked={formData.hasInsurance}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(
                              "hasInsurance",
                              checked as boolean
                            )
                          }
                        />
                        <label
                          htmlFor="hasInsurance"
                          className="text-sm font-medium cursor-pointer"
                        >
                          Có bảo hiểm trách nhiệm dân sự
                        </label>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-6">
                        <div>
                          <Label>Giấy phép kinh doanh (PDF/JPG)</Label>
                          <div className="mt-2">
                            <label
                              htmlFor="businessLicenseFile"
                              className="cursor-pointer flex items-center gap-2 border-2 border-dashed border-border rounded-lg p-4 hover:border-primary transition-all"
                            >
                              <Upload className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                {uploadedFiles.businessLicense
                                  ? uploadedFiles.businessLicense.name
                                  : "Tải lên tệp"}
                              </span>
                              <input
                                id="businessLicenseFile"
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, "businessLicense")
                                }
                              />
                            </label>
                          </div>
                        </div>

                        <div>
                          <Label>Giấy phép vận tải (PDF/JPG)</Label>
                          <div className="mt-2">
                            <label
                              htmlFor="transportLicenseFile"
                              className="cursor-pointer flex items-center gap-2 border-2 border-dashed border-border rounded-lg p-4 hover:border-primary transition-all"
                            >
                              <Upload className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                {uploadedFiles.transportLicense
                                  ? uploadedFiles.transportLicense.name
                                  : "Tải lên tệp"}
                              </span>
                              <input
                                id="transportLicenseFile"
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, "transportLicense")
                                }
                              />
                            </label>
                          </div>
                        </div>

                        <div>
                          <Label>Giấy bảo hiểm (PDF/JPG)</Label>
                          <div className="mt-2">
                            <label
                              htmlFor="insuranceFile"
                              className="cursor-pointer flex items-center gap-2 border-2 border-dashed border-border rounded-lg p-4 hover:border-primary transition-all"
                            >
                              <Upload className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                {uploadedFiles.insurance
                                  ? uploadedFiles.insurance.name
                                  : "Tải lên tệp"}
                              </span>
                              <input
                                id="insuranceFile"
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, "insurance")
                                }
                              />
                            </label>
                          </div>
                        </div>

                        <div>
                          <Label>Ảnh công ty/xe (JPG/PNG)</Label>
                          <div className="mt-2">
                            <label
                              htmlFor="companyPhotoFile"
                              className="cursor-pointer flex items-center gap-2 border-2 border-dashed border-border rounded-lg p-4 hover:border-primary transition-all"
                            >
                              <Upload className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">
                                {uploadedFiles.companyPhoto
                                  ? uploadedFiles.companyPhoto.name
                                  : "Tải lên ảnh"}
                              </span>
                              <input
                                id="companyPhotoFile"
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, "companyPhoto")
                                }
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Mô tả */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Award className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-semibold">
                        Giới thiệu công ty
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="description">
                          Mô tả về công ty & dịch vụ
                        </Label>
                        <Textarea
                          id="description"
                          name="description"
                          value={formData.description}
                          onChange={handleInputChange}
                          placeholder="Giới thiệu về lịch sử, thế mạnh, dịch vụ của công ty..."
                          rows={4}
                        />
                      </div>

                      <div>
                        <Label htmlFor="experience">
                          Kinh nghiệm trong ngành
                        </Label>
                        <Textarea
                          id="experience"
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          placeholder="Số năm hoạt động, thành tích, giải thưởng đạt được..."
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Điều khoản */}
                  <div className="space-y-4">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agreeTerms"
                        checked={formData.agreeTerms}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange("agreeTerms", checked as boolean)
                        }
                        required
                      />
                      <label
                        htmlFor="agreeTerms"
                        className="text-sm cursor-pointer"
                      >
                        Tôi đồng ý với{" "}
                        <a
                          href="/terms"
                          className="text-primary hover:underline"
                        >
                          Điều khoản sử dụng
                        </a>{" "}
                        của BusGo <span className="text-red-500">*</span>
                      </label>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agreePolicy"
                        checked={formData.agreePolicy}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange(
                            "agreePolicy",
                            checked as boolean
                          )
                        }
                        required
                      />
                      <label
                        htmlFor="agreePolicy"
                        className="text-sm cursor-pointer"
                      >
                        Tôi đồng ý với{" "}
                        <a
                          href="/privacy"
                          className="text-primary hover:underline"
                        >
                          Chính sách bảo mật
                        </a>{" "}
                        và cam kết cung cấp thông tin chính xác{" "}
                        <span className="text-red-500">*</span>
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.back()}
                      className="flex-1"
                    >
                      Hủy
                    </Button>
                    <Button type="submit" className="flex-1">
                      Gửi đăng ký
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </form>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold mb-4">Cần hỗ trợ?</h2>
            <p className="text-muted-foreground mb-6">
              Liên hệ với đội ngũ chăm sóc đối tác của chúng tôi
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <span className="font-medium">1900 xxxx</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <span className="font-medium">partner@busgo.vn</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
