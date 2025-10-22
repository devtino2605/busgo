import { useState, useEffect } from "react";

const HeroVideo = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(
    null
  );

  useEffect(() => {
    if (videoElement) {
      if (isPlaying) {
        videoElement.play().catch((error) => {
          console.log("Autoplay was prevented:", error);
          setIsPlaying(false);
        });
      } else {
        videoElement.pause();
      }
    }
  }, [isPlaying, videoElement]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      {/* Video Background */}
      <video
        ref={setVideoElement}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/placeholder.svg"
      >
        {/* Thêm video source của bạn ở đây */}
        <source
          src="/videos/istockphoto-1435904755-640_adpp_is.mp4"
          type="video/mp4"
        />
        {/* Fallback: Nếu không có video, hiển thị gradient động */}
        <div className="w-full h-full bg-gradient-to-br from-primary via-blue-600 to-purple-700" />
      </video>

      {/* Overlay để làm tối video và tạo contrast với text */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/60" />

      {/* Animated Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/30 animate-pulse"
        style={{ animationDuration: "4s" }}
      />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-white/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/3 right-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float-delayed" />
    </div>
  );
};

export default HeroVideo;
