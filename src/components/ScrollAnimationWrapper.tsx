import { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

interface ScrollAnimationWrapperProps {
  children: ReactNode;
  animation?:
    | "fade-in-up"
    | "fade-in-down"
    | "fade-in-left"
    | "fade-in-right"
    | "scale-in"
    | "bounce-in"
    | "slide-in-up";
  delay?: number;
  className?: string;
  threshold?: number;
  triggerOnce?: boolean;
}

export const ScrollAnimationWrapper = ({
  children,
  animation = "fade-in-up",
  delay = 0,
  className = "",
  threshold = 0.1,
  triggerOnce = true,
}: ScrollAnimationWrapperProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold, triggerOnce });

  return (
    <div
      ref={ref}
      className={cn(
        "animate-on-scroll",
        isVisible && `animate-${animation}`,
        className
      )}
      style={{ "--delay": delay } as React.CSSProperties}
    >
      {children}
    </div>
  );
};
