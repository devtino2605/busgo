import { useState } from "react";
import { cn } from "@/lib/utils";

interface SeatSelectorProps {
  totalSeats?: number;
  bookedSeats?: number[];
  onSeatsChange: (seats: number[]) => void;
  maxSeats?: number;
}

const SeatSelector = ({ 
  totalSeats = 40, 
  bookedSeats = [], 
  onSeatsChange,
  maxSeats = 5
}: SeatSelectorProps) => {
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  const handleSeatClick = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return;

    let newSelectedSeats: number[];
    if (selectedSeats.includes(seatNumber)) {
      newSelectedSeats = selectedSeats.filter((s) => s !== seatNumber);
    } else {
      if (selectedSeats.length >= maxSeats) {
        return;
      }
      newSelectedSeats = [...selectedSeats, seatNumber];
    }
    setSelectedSeats(newSelectedSeats);
    onSeatsChange(newSelectedSeats);
  };

  const getSeatStatus = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return "booked";
    if (selectedSeats.includes(seatNumber)) return "selected";
    return "available";
  };

  const seats = Array.from({ length: totalSeats }, (_, i) => i + 1);
  const rows = Math.ceil(totalSeats / 4);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4 justify-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-muted border border-border rounded"></div>
          <span className="text-muted-foreground">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded"></div>
          <span className="text-muted-foreground">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-destructive/20 border border-destructive rounded"></div>
          <span className="text-muted-foreground">Booked</span>
        </div>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="mb-4 text-center text-sm font-medium text-muted-foreground">
          Front (Driver)
        </div>
        
        <div className="space-y-3">
          {Array.from({ length: rows }, (_, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-2">
              {seats
                .slice(rowIndex * 4, rowIndex * 4 + 4)
                .map((seatNumber) => {
                  const status = getSeatStatus(seatNumber);
                  return (
                    <button
                      key={seatNumber}
                      onClick={() => handleSeatClick(seatNumber)}
                      disabled={status === "booked"}
                      className={cn(
                        "w-10 h-10 sm:w-12 sm:h-12 rounded font-medium text-sm transition-all",
                        "flex items-center justify-center",
                        status === "available" &&
                          "bg-muted border border-border hover:bg-primary/10 hover:border-primary",
                        status === "selected" &&
                          "bg-primary text-primary-foreground shadow-md scale-105",
                        status === "booked" &&
                          "bg-destructive/20 border border-destructive cursor-not-allowed opacity-50"
                      )}
                    >
                      {seatNumber}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-sm font-medium text-foreground">
            Selected Seats: {selectedSeats.sort((a, b) => a - b).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
};

export default SeatSelector;
