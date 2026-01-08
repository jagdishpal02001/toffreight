"use client";
import Carousel from "react-bootstrap/Carousel";
import TextAnimate from "./HelperComponents/TextAnimate";
import AppContext from "@/contexts/AppContext/AppContext";
import { useContext } from "react";

function CarouselComponent() {
  const { screenDimension } = useContext(AppContext);
  return (
    <Carousel fade>
      <Carousel.Item interval={10000}>
        <div className="carouselImageItem">
          {screenDimension.width <= 950 ? (
            <video autoPlay muted style={{ height: "-webkit-fill-available" }}>
              <source src={"/sampleVideo_mobile.mp4"} type="video/mp4"></source>
            </video>
          ) : (
            <video autoPlay muted>
              <source src={"/sampleVideo.mp4"} type="video/mp4"></source>
            </video>
          )}
        </div>
        <Carousel.Caption className={"carouselCaptionAtTop"}>
          <h1>
            <TextAnimate text="Your Freight, Delivered Faster" duration={1} />
          </h1>
          <p>
            <TextAnimate text="Find and book a great experience" duration={2} />
          </p>
          <button>Request a quote</button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <div
          className="carouselImageItem"
          style={{
            backgroundImage:
              "linear-gradient(rgb(255 255 255 / 50%), rgb(0 0 0 / 50%)),url('/images/Carousel-image1.jpg')",
          }}
        ></div>
        <Carousel.Caption className={"carouselCaptionAtTop"}>
          <h1>Best Freight System</h1>
          <p>Find and book a great experience</p>
          <button>Request a quote</button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <div
          className="carouselImageItem"
          style={{
            backgroundImage:
              "linear-gradient(rgb(255 255 255 / 50%), rgb(0 0 0 / 50%)),url('/images/Carousel-image2.jpg')",
          }}
        ></div>
        <Carousel.Caption className={"carouselCaptionAtTop"}>
          <h1>Best Freight System</h1>
          <p>Find and book a great experience</p>
          <button>Request a quote</button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <div
          className="carouselImageItem"
          style={{
            backgroundImage:
              "linear-gradient(rgb(255 255 255 / 50%), rgb(0 0 0 / 50%)),url('/images/Carousel-image3.jpg')",
          }}
        ></div>
        <Carousel.Caption className={"carouselCaptionAtTop"}>
          <h1>Best Freight System</h1>
          <p>Find and book a great experience</p>
          <button>Request a quote</button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <div
          className="carouselImageItem"
          style={{
            backgroundImage:
              "linear-gradient(rgb(255 255 255 / 50%), rgb(0 0 0 / 50%)),url('/images/Carousel-image4.jpg')",
          }}
        ></div>
        <Carousel.Caption className={"carouselCaptionAtTop"}>
          <h1>Best Freight System</h1>
          <p>Find and book a great experience</p>
          <button>Request a quote</button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <div
          className="carouselImageItem"
          style={{
            backgroundImage:
              "linear-gradient(rgb(255 255 255 / 50%), rgb(0 0 0 / 50%)),url('/images/Carousel-image5.jpg')",
          }}
        ></div>
        <Carousel.Caption className={"carouselCaptionAtTop"}>
          <h1>Best Freight System</h1>
          <p>Find and book a great experience</p>
          <button>Request a quote</button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselComponent;
