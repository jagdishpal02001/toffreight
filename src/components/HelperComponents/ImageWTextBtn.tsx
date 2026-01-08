"use client";
import { ArrowForward } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import React from "react";

function ImageWTextBtn({ img }: { img: string }) {
  const router = useRouter();
  return (
    <div className="bg-background">
      <div className="relative h-[800px] w-full overflow-hidden">
        <img
          src={img}
          alt="Transportation"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="px-4 text-center">
            <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              Move a load today
            </h1>
            <p className="mb-8 text-xl text-white">
              Your Trusted Partner in Freight and Logistics
            </p>
            <button
              onClick={() => router.push("/login")}
              className="inline flex items-center gap-2 rounded-sm bg-black px-8 py-3 text-white transition-all duration-300 hover:bg-opacity-90"
            >
              Get Started <ArrowForward />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageWTextBtn;
