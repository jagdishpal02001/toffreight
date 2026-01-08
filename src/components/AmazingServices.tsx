"use client";
import React from "react";
import Image from "next/image";
import AmazingServicestyle from "../styles/amazingServices.module.css";
import { motion } from "framer-motion";

function AmazingServices() {
  const CardData = [
    {
      img: "https://cdn-icons-png.flaticon.com/512/44/44582.png",
      heading: "99% On-Time Delivery",
      desc: "Trust us to deliver your cargo on time, every time. With cargo insurance, secure online payments, and paperless workflows, we ensure your business runs smoothly and efficiently. Let’s grow together.",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/3841/3841503.png",
      heading: "150+ Countries Served",
      desc: "Expand your reach with our global shipping network. Backed by cargo insurance, seamless online payments, and eco-friendly paperless workflows, we’re here to support your business growth every step of the way.",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/1139/1139982.png",
      heading: "24/7 Customer Support",
      desc: "We’re always here for you, around the clock. With cargo insurance, easy online payments, and paperless workflows, we make shipping simple and reliable. Take your business to new heights with our support.",
    },
  ];

  return (
    <div className="container mt-5">
      {/* <section className={AmazingServicestyle.headerSection}>
        <h6 className="text-uppercase">Best In Class Services</h6>
        <h4 className="fw-bold">Amazing Services</h4>
        <button className={AmazingServicestyle.contactBtn}>Contact Us</button>
      </section> */}
      <div className={AmazingServicestyle.cardsContainer}>
        {CardData?.map((item, key) => {
          return (
            <motion.div
              className={AmazingServicestyle.cardContainer}
              key={key}
              initial={{
                opacity: 0,
                // if odd index card,slide from right instead of left
                x: key % 2 === 0 ? 50 : -50,
              }}
              whileInView={{
                opacity: 1,
                x: 0, // Slide in to its original position
                transition: {
                  duration: 1, // Animation duration
                },
              }}
              viewport={{ once: true }}
            >
              <Image
                src={item?.img}
                width={40}
                height={40}
                alt="Service_Image"
              />
              <h5 className="fw-bold">{item?.heading}</h5>
              <p className={AmazingServicestyle.cardDescription}>
                {item?.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default AmazingServices;
