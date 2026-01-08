"use client";
import React from "react";
import {
  LocalShipping,
  Public,
  AccountTree,
  TrackChanges,
  SupportAgent,
  ArrowForward,
} from "@mui/icons-material";
import { useRouter } from "next/navigation";

const ShippingServices = () => {
  const router = useRouter();

  const services = [
    {
      id: 1,
      title: "International Shipping",
      icon: <Public className="text-4xl" />,
      description:
        "Global shipping solutions with comprehensive network coverage",
      details:
        "Our international shipping services connect businesses worldwide through efficient logistics networks.",
    },
    {
      id: 2,
      title: "Local Freight",
      icon: <LocalShipping className="text-4xl" />,
      description: "Reliable local transportation and delivery services",
      details:
        "Efficient local freight solutions with real-time tracking and guaranteed delivery times.",
    },
    {
      id: 3,
      title: "Cargo Logistics",
      icon: <AccountTree className="text-4xl" />,
      description: "End-to-end cargo management solutions",
      details:
        "Comprehensive cargo logistics services including warehousing and distribution.",
    },
    {
      id: 4,
      title: "Supply Chain",
      icon: <TrackChanges className="text-4xl" />,
      description: "Integrated supply chain management",
      details:
        "Optimize your supply chain with our advanced management systems and expertise.",
    },
    {
      id: 5,
      title: "Specialized Transport",
      icon: <SupportAgent className="text-4xl" />,
      description: "Custom transportation solutions for unique needs",
      details:
        "Specialized transportation services for unusual or high-value cargo requirements.",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[600px] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
          alt="Transportation"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="px-4 text-center">
            <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              Global Shipping & Transportation Services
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

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center text-3xl font-bold">Our Services</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              // onClick={() => setSelectedService(service)}
              style={{ pointerEvents: "initial" }}
              className="bg-card cursor-pointer rounded-sm p-6 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <div className="flex flex-col items-center text-center">
                {service.icon}
                <h3 className="mb-2 mt-4 text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="text-accent">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16" style={{ backgroundColor: "rgb(234 234 234)" }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-8 text-3xl font-bold">Ready to Ship?</h2>
          <p className="text-accent mx-auto mb-8 max-w-2xl">
            Contact us today to discuss your shipping needs and get a customized
            solution for your business.
          </p>
          <button
            className="me-8 rounded-sm bg-black px-4 py-2 text-white transition-all duration-300 hover:bg-opacity-90 md:px-8 md:py-3"
            onClick={() => {
              router.push("/contact-us");
            }}
          >
            Contact us
          </button>
          <button
            className="rounded-sm bg-black px-4 py-2 text-white transition-all duration-300 hover:bg-opacity-90 md:px-8 md:py-3"
            onClick={() => {
              router.push("/login");
            }}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingServices;
