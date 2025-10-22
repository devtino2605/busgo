import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Clock, MapPin } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { format } from "date-fns";

interface SearchHistory {
  id: string;
  from_city: string;
  to_city: string;
  date: string;
  passengers: number;
  created_at: string;
}

const SearchHistoryList = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [history, setHistory] = useState<SearchHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch history when backend is ready
    setLoading(false);
    // if (!user) {
    //   setLoading(false);
    //   return;
    // }

    // const fetchHistory = async () => {
    //   const { data, error } = await supabase
    //     .from("search_history")
    //     .select("*")
    //     .eq("user_id", user.id)
    //     .order("created_at", { ascending: false })
    //     .limit(5);

    //   if (!error && data) {
    //     setHistory(data);
    //   }
    //   setLoading(false);
    // };

    // fetchHistory();
  }, [user]);

  if (!user || loading || history.length === 0) return null;

  const handleHistoryClick = (item: SearchHistory) => {
    const params = new URLSearchParams({
      from: item.from_city,
      to: item.to_city,
      date: item.date,
      passengers: item.passengers.toString(),
    });
    router.push(`/search-results?${params.toString()}`);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Lịch sử tìm kiếm gần đây
      </h3>
      <div className="grid grid-cols-1 gap-3">
        {history.map((item) => (
          <Card
            key={item.id}
            className="p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleHistoryClick(item)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">
                    {item.from_city} → {item.to_city}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(item.date), "dd/MM/yyyy")} •{" "}
                    {item.passengers} người
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SearchHistoryList;
