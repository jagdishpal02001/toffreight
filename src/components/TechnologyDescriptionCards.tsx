/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { PageRoutes } from "@/Helpers/Constants";
import { useRouter } from "next/navigation";

const ImageTextCard = ({ cards }) => {
  const router = useRouter();
  return (
    <div className="container mx-auto px-4 py-12 font-thin">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} mb-16 items-center gap-8`}
        >
          <div className="relative w-full overflow-hidden shadow-sm lg:w-1/2">
            <img
              src={card.imageUrl}
              alt={card.heading}
              className="h-[400px] w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div className="w-full space-y-6 lg:w-1/2">
            <h2 className="text-heading font-heading text-foreground">
              {card.heading}
            </h2>
            <p className="font-body text-accent-foreground leading-relaxed text-body">
              {card.description}
            </p>
            <button
              style={{ color: "white" }}
              className="text-primary-foreground focus:ring-ring inline-flex items-center gap-2 rounded-sm bg-black px-6 py-3 transition-opacity hover:opacity-90 focus:outline-none focus:ring-2"
              aria-label={`${card.buttonText} for ${card.heading}`}
              onClick={() => router.push(PageRoutes.login)}
            >
              {card.buttonText}
              <ArrowForward />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const App = () => {
  const cardData = [
    {
      imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",
      heading: "Modern Workspace Solutions",
      description:
        "Transform your workspace with our cutting-edge solutions designed to boost productivity and enhance collaboration. Our innovative approach combines ergonomic design with technological advancement.",
      buttonText: "Learn More",
      buttonLink: "/workspace",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      heading: "Team Collaboration Tools",
      description:
        "Empower your team with state-of-the-art collaboration tools that make remote work seamless and efficient. Experience the future of team communication and project management.",
      buttonText: "Explore Tools",
      buttonLink: "/tools",
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
      heading: "Professional Development",
      description:
        "Invest in your team's growth with our comprehensive professional development programs. From leadership training to technical skills, we help your team stay ahead of the curve.",
      buttonText: "Get Started",
      buttonLink: "/development",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      <ImageTextCard cards={cardData} />
    </div>
  );
};

export default App;
