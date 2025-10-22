import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "./ui/card";
import { Award } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const LoyaltyPoints = () => {
  const { user } = useAuth();
  const [totalPoints, setTotalPoints] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch points when backend is ready
    setLoading(false);
    // if (!user) return;

    // const fetchPoints = async () => {
    //   const { data, error } = await supabase
    //     .from("user_total_points")
    //     .select("total_points")
    //     .eq("user_id", user.id)
    //     .single();

    //   if (!error && data) {
    //     setTotalPoints(data.total_points || 0);
    //   }
    //   setLoading(false);
    // };

    // fetchPoints();
  }, [user]);

  if (!user || loading) return null;

  return (
    <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10">
      <div className="flex items-center gap-4">
        <Award className="w-12 h-12 text-primary" />
        <div>
          <h3 className="text-2xl font-bold">{totalPoints} điểm</h3>
          <p className="text-sm text-muted-foreground">Điểm thưởng của bạn</p>
        </div>
      </div>
    </Card>
  );
};

export default LoyaltyPoints;
