import { useEffect, useState } from "react";

const BusAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Road */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent">
        <div className="absolute bottom-8 left-0 right-0 h-1 bg-white/30">
          <div className="absolute inset-0 flex items-center justify-around animate-road-lines">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-12 h-1 bg-white/50"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Animated Bus */}
      <div
        className={`absolute bottom-16 transition-all duration-[2000ms] ease-out ${
          isVisible ? "left-[45%]" : "-left-32"
        }`}
      >
        <div className="relative animate-bus-bounce">
          {/* Bus Body */}
          <svg
            width="120"
            height="80"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-2xl"
          >
            {/* Bus Main Body */}
            <rect
              x="10"
              y="20"
              width="100"
              height="45"
              rx="8"
              fill="#2563eb"
              stroke="#1e40af"
              strokeWidth="2"
            />

            {/* Windows */}
            <rect
              x="20"
              y="28"
              width="15"
              height="12"
              rx="2"
              fill="#93c5fd"
              opacity="0.9"
            />
            <rect
              x="40"
              y="28"
              width="15"
              height="12"
              rx="2"
              fill="#93c5fd"
              opacity="0.9"
            />
            <rect
              x="60"
              y="28"
              width="15"
              height="12"
              rx="2"
              fill="#93c5fd"
              opacity="0.9"
            />
            <rect
              x="80"
              y="28"
              width="15"
              height="12"
              rx="2"
              fill="#93c5fd"
              opacity="0.9"
            />

            {/* Windshield */}
            <path
              d="M 15 25 L 20 20 L 35 20 L 38 25 Z"
              fill="#60a5fa"
              opacity="0.8"
            />

            {/* Side Stripe */}
            <rect x="15" y="50" width="90" height="4" fill="#ff6b35" />

            {/* Headlight */}
            <circle cx="15" cy="35" r="3" fill="#fbbf24" opacity="0.9" />

            {/* Front Bumper */}
            <rect x="8" y="55" width="8" height="8" rx="2" fill="#1e40af" />

            {/* Wheels */}
            <g>
              <circle
                cx="30"
                cy="68"
                r="10"
                fill="#374151"
                stroke="#1f2937"
                strokeWidth="2"
              />
              <circle cx="30" cy="68" r="5" fill="#6b7280" />
              <circle
                cx="90"
                cy="68"
                r="10"
                fill="#374151"
                stroke="#1f2937"
                strokeWidth="2"
              />
              <circle cx="90" cy="68" r="5" fill="#6b7280" />
            </g>

            {/* Door */}
            <rect
              x="85"
              y="45"
              width="18"
              height="18"
              rx="2"
              fill="#1e40af"
              opacity="0.7"
            />
            <line
              x1="94"
              y1="47"
              x2="94"
              y2="61"
              stroke="#3b82f6"
              strokeWidth="1"
            />

            {/* Details/Vents */}
            <line
              x1="100"
              y1="30"
              x2="103"
              y2="30"
              stroke="#1e40af"
              strokeWidth="1.5"
            />
            <line
              x1="100"
              y1="35"
              x2="103"
              y2="35"
              stroke="#1e40af"
              strokeWidth="1.5"
            />
            <line
              x1="100"
              y1="40"
              x2="103"
              y2="40"
              stroke="#1e40af"
              strokeWidth="1.5"
            />
          </svg>

          {/* Smoke/Exhaust Animation */}
          <div className="absolute -right-8 top-8">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 bg-white/40 rounded-full animate-smoke"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  left: `${i * 8}px`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Clouds */}
      <div className="absolute top-10 left-[10%] animate-float">
        <div className="w-20 h-8 bg-white/20 rounded-full blur-sm" />
      </div>
      <div className="absolute top-20 right-[15%] animate-float-delayed">
        <div className="w-16 h-6 bg-white/15 rounded-full blur-sm" />
      </div>
    </div>
  );
};

export default BusAnimation;
