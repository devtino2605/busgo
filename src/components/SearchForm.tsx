"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, MapPin, Users, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

interface FormErrors {
  from?: string;
  to?: string;
  date?: string;
  passengers?: string;
}

// Danh sách các thành phố/tỉnh phổ biến
const CITIES = [
  // Miền Bắc
  "Hà Nội",
  "Hải Phòng",
  "Hạ Long",
  "Ninh Bình",
  "Sapa",
  "Hải Dương",
  "Thái Nguyên",
  "Nam Định",
  "Thanh Hóa",
  "Vinh",
  "Hà Giang",
  "Cao Bằng",
  "Lạng Sơn",
  "Quảng Ninh",
  // Miền Trung
  "Đà Nẵng",
  "Huế",
  "Hội An",
  "Quảng Bình",
  "Đồng Hới",
  "Quy Nhơn",
  "Nha Trang",
  "Phú Yên",
  "Quảng Ngãi",
  "Tam Kỳ",
  // Miền Nam
  "TP.HCM",
  "Tp. Hồ Chí Minh",
  "Vũng Tàu",
  "Đà Lạt",
  "Phan Thiết",
  "Cần Thơ",
  "Mỹ Tho",
  "Bến Tre",
  "Vĩnh Long",
  "Long Xuyên",
  "Châu Đốc",
  "Rạch Giá",
  "Cà Mau",
  "Sóc Trăng",
  "Bạc Liêu",
  "Buôn Ma Thuột",
  "Pleiku",
  "Kon Tum",
  "Biên Hòa",
  "Tây Ninh",
  "Phu Quốc",
  "Côn Đảo",
];

const SearchForm = () => {
  const router = useRouter();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState<Date>();
  const [passengers, setPassengers] = useState("1");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Autocomplete states
  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);

  const fromInputRef = useRef<HTMLInputElement>(null);
  const toInputRef = useRef<HTMLInputElement>(null);
  const fromSuggestionsRef = useRef<HTMLDivElement>(null);
  const toSuggestionsRef = useRef<HTMLDivElement>(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        fromSuggestionsRef.current &&
        !fromSuggestionsRef.current.contains(event.target as Node) &&
        !fromInputRef.current?.contains(event.target as Node)
      ) {
        setShowFromSuggestions(false);
      }
      if (
        toSuggestionsRef.current &&
        !toSuggestionsRef.current.contains(event.target as Node) &&
        !toInputRef.current?.contains(event.target as Node)
      ) {
        setShowToSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterCities = (query: string): string[] => {
    if (!query || query.length < 1) return [];

    const normalizedQuery = query
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return CITIES.filter((city) => {
      const normalizedCity = city
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return normalizedCity.includes(normalizedQuery);
    }).slice(0, 8); // Limit to 8 suggestions
  };

  const handleFromChange = (value: string) => {
    setFrom(value);
    setFromSuggestions(filterCities(value));
    setShowFromSuggestions(true);
    setActiveSuggestionIndex(-1);
    if (touched.from) validateForm();
  };

  const handleToChange = (value: string) => {
    setTo(value);
    setToSuggestions(filterCities(value));
    setShowToSuggestions(true);
    setActiveSuggestionIndex(-1);
    if (touched.to) validateForm();
  };

  const selectFromSuggestion = (city: string) => {
    setFrom(city);
    setShowFromSuggestions(false);
    setTouched({ ...touched, from: true });
    validateForm();
  };

  const selectToSuggestion = (city: string) => {
    setTo(city);
    setShowToSuggestions(false);
    setTouched({ ...touched, to: true });
    validateForm();
  };

  const handleFromKeyDown = (e: React.KeyboardEvent) => {
    if (!showFromSuggestions || fromSuggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev < fromSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter" && activeSuggestionIndex >= 0) {
      e.preventDefault();
      selectFromSuggestion(fromSuggestions[activeSuggestionIndex]);
    } else if (e.key === "Escape") {
      setShowFromSuggestions(false);
    }
  };

  const handleToKeyDown = (e: React.KeyboardEvent) => {
    if (!showToSuggestions || toSuggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) =>
        prev < toSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSuggestionIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter" && activeSuggestionIndex >= 0) {
      e.preventDefault();
      selectToSuggestion(toSuggestions[activeSuggestionIndex]);
    } else if (e.key === "Escape") {
      setShowToSuggestions(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!from || from.trim().length < 2) {
      newErrors.from = "Vui lòng nhập điểm đi (tối thiểu 2 ký tự)";
    }

    if (!to || to.trim().length < 2) {
      newErrors.to = "Vui lòng nhập điểm đến (tối thiểu 2 ký tự)";
    }

    if (from && to && from.toLowerCase() === to.toLowerCase()) {
      newErrors.to = "Điểm đến phải khác điểm đi";
    }

    if (!date) {
      newErrors.date = "Vui lòng chọn ngày khởi hành";
    }

    const passengerNum = parseInt(passengers);
    if (
      !passengers ||
      isNaN(passengerNum) ||
      passengerNum < 1 ||
      passengerNum > 10
    ) {
      newErrors.passengers = "Số hành khách phải từ 1-10 người";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validateForm();
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ from: true, to: true, date: true, passengers: true });

    if (!validateForm()) {
      return;
    }

    // TODO: Save to search history when backend is ready
    // const {
    //   data: { user },
    // } = await supabase.auth.getUser();
    // if (user) {
    //   await supabase.from("search_history").insert({
    //     user_id: user.id,
    //     from_city: from,
    //     to_city: to,
    //     date: format(date!, "yyyy-MM-dd"),
    //     passengers: parseInt(passengers),
    //   });
    // }

    // Navigate with query params instead of state
    const params = new URLSearchParams({
      from,
      to,
      date: format(date!, "yyyy-MM-dd"),
      passengers,
    });
    router.push(`/search-results?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="bg-card p-6 rounded-lg shadow-lg border border-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="space-y-2">
          <Label htmlFor="from" className="text-sm font-medium text-black">
            Điểm đi <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
            <Input
              ref={fromInputRef}
              id="from"
              placeholder="VD: Hà Nội"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onKeyDown={handleFromKeyDown}
              onFocus={() => {
                if (from) {
                  setFromSuggestions(filterCities(from));
                  setShowFromSuggestions(true);
                }
              }}
              onBlur={() => handleBlur("from")}
              className={cn(
                "pl-10 text-black",
                touched.from &&
                  errors.from &&
                  "border-red-500 focus-visible:ring-red-500"
              )}
              autoComplete="off"
              required
            />

            {/* Suggestions dropdown */}
            {showFromSuggestions && fromSuggestions.length > 0 && (
              <div
                ref={fromSuggestionsRef}
                className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
              >
                {fromSuggestions.map((city, index) => (
                  <div
                    key={city}
                    onClick={() => selectFromSuggestion(city)}
                    className={cn(
                      "px-4 py-3 cursor-pointer flex items-center gap-2 hover:bg-primary/10 transition-colors",
                      index === activeSuggestionIndex && "bg-primary/10",
                      index === 0 && "rounded-t-lg",
                      index === fromSuggestions.length - 1 && "rounded-b-lg"
                    )}
                  >
                    <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-gray-700">{city}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          {touched.from && errors.from && (
            <div className="flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.from}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="to" className="text-sm font-medium text-black">
            Điểm đến <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
            <Input
              ref={toInputRef}
              id="to"
              placeholder="VD: TP.HCM"
              value={to}
              onChange={(e) => handleToChange(e.target.value)}
              onKeyDown={handleToKeyDown}
              onFocus={() => {
                if (to) {
                  setToSuggestions(filterCities(to));
                  setShowToSuggestions(true);
                }
              }}
              onBlur={() => handleBlur("to")}
              className={cn(
                "pl-10 text-black",
                touched.to &&
                  errors.to &&
                  "border-red-500 focus-visible:ring-red-500"
              )}
              autoComplete="off"
              required
            />

            {/* Suggestions dropdown */}
            {showToSuggestions && toSuggestions.length > 0 && (
              <div
                ref={toSuggestionsRef}
                className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
              >
                {toSuggestions.map((city, index) => (
                  <div
                    key={city}
                    onClick={() => selectToSuggestion(city)}
                    className={cn(
                      "px-4 py-3 cursor-pointer flex items-center gap-2 hover:bg-primary/10 transition-colors",
                      index === activeSuggestionIndex && "bg-primary/10",
                      index === 0 && "rounded-t-lg",
                      index === toSuggestions.length - 1 && "rounded-b-lg"
                    )}
                  >
                    <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-gray-700">{city}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          {touched.to && errors.to && (
            <div className="flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.to}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="date" className="text-sm font-medium text-black">
            Ngày khởi hành <span className="text-red-500">*</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                onBlur={() => handleBlur("date")}
                className={cn(
                  "w-full justify-start text-left font-normal text-black",
                  !date && "text-muted-foreground",
                  touched.date && errors.date && "border-red-500"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "dd/MM/yyyy") : "Chọn ngày"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(newDate) => {
                  setDate(newDate);
                  setTouched({ ...touched, date: true });
                  if (touched.date) validateForm();
                }}
                initialFocus
                disabled={(date) => date < new Date()}
                className="bg-card"
              />
            </PopoverContent>
          </Popover>
          {touched.date && errors.date && (
            <div className="flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.date}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="passengers"
            className="text-sm font-medium text-black"
          >
            Số hành khách <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="passengers"
              type="number"
              min="1"
              max="10"
              value={passengers}
              onChange={(e) => {
                setPassengers(e.target.value);
                if (touched.passengers) validateForm();
              }}
              onBlur={() => handleBlur("passengers")}
              className={cn(
                "pl-10 text-black",
                touched.passengers &&
                  errors.passengers &&
                  "border-red-500 focus-visible:ring-red-500"
              )}
              required
            />
          </div>
          {touched.passengers && errors.passengers && (
            <div className="flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.passengers}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium invisible">&nbsp;</Label>
          <Button
            type="submit"
            className="w-full cursor-pointer font-bold hover-lift"
            variant="accent"
            size="lg"
          >
            🔍 Tìm chuyến xe
          </Button>
          {/* Placeholder để giữ chiều cao như các field khác */}
          <div className="h-5"></div>
        </div>
      </div>
    </form>
  );
};

export default SearchForm;
