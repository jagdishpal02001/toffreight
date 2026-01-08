"use client";
import { useState, useRef } from "react";
import {
  PlayArrow as FaPlay,
  Pause as FaPause,
  Share as BsShare,
} from "@mui/icons-material";
import TextAnimate from "./HelperComponents/TextAnimate";

const VideoDescription = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [error, setError] = useState(false);
  const videoRef = useRef(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoError = () => {
    setError(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "https://www.toffreight.com",
        text: "Your Freight, Delivered Faster",
        url: window.location.href,
      });
    }
  };

  return (
    <div className="bg-background flex w-screen items-center justify-center p-0">
      <div className="relative h-[80vh] w-full">
        {error ? (
          <div className="bg-muted flex h-full items-center justify-center">
            <p className="text-accent">
              Video failed to load. Please try again later.
            </p>
          </div>
        ) : (
          <div className="group relative h-full">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              onError={handleVideoError}
              poster="https://images.unsplash.com/photo-1682687982501-1e58ab814714"
              autoPlay
              loop
              muted
            >
              <source src="/videos/BannerVideo2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h1 className="text-heading font-heading mb-2 line-clamp-2 text-white">
                  <TextAnimate
                    text="Your Freight, Delivered Faster"
                    duration={1}
                  />
                </h1>
                <p className="mb-4 line-clamp-3 font-thin text-white">
                  <TextAnimate
                    text="Leverage the top-notch integration of technology, partnerships, and capacity to achieve significant outcomes. At Toffreight, we excel in navigating complexities, creating new efficiencies at each step of the journey to enable businesses to operate as intelligently as possible."
                    duration={1}
                  />
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={handlePlayPause}
                    className="text-primary-foreground flex items-center gap-2 rounded-sm bg-white px-6 py-2 transition-colors hover:bg-primary/90"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? <FaPause /> : <FaPlay />}
                    {isPlaying ? "Pause" : "Play"}
                  </button>
                  <button
                    onClick={handleShare}
                    className="text-secondary-foreground flex items-center gap-2 rounded-sm bg-secondary px-6 py-2 transition-colors hover:bg-secondary/90"
                    aria-label="Share video"
                  >
                    <BsShare />
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoDescription;
