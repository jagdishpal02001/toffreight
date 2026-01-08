"use client";
import React, { useState } from "react";
import NewsUpdates from "../styles/newsAndUpdates.module.css";
import Image from "next/image";
import Slider from "react-slick";

function NewsAndUpdates() {
  const [isLeftClicked, setIsLeftClicked] = useState(false);
  const [NewsAndUpdatesData, setNewsAndUpdatesData] = useState([
    {
      isMustRead: true,
      title: "Updates 2023",
      field: "Innovations",
      time: "12 hours",
      viewDetailLink: "",
      showViewDetail: false,
      backgroundImg:
        "https://th.bing.com/th/id/OIP.YDrTn77eWNhPCzmrPkOfyQHaE7?rs=1&pid=ImgDetMain",
      id: 123,
    },
    {
      isMustRead: false,
      title: "Updates 2023",
      field: "Innovations",
      time: "12 hours",
      viewDetailLink: "",
      showViewDetail: false,
      backgroundImg:
        "https://th.bing.com/th/id/OIP.YDrTn77eWNhPCzmrPkOfyQHaE7?rs=1&pid=ImgDetMain",
      id: 124,
    },
    {
      isMustRead: true,
      title: "Updates 2023",
      field: "Innovations",
      time: "12 hours",
      viewDetailLink: "",
      showViewDetail: false,
      backgroundImg:
        "https://th.bing.com/th/id/OIP.YDrTn77eWNhPCzmrPkOfyQHaE7?rs=1&pid=ImgDetMain",
      id: 125,
    },
    {
      isMustRead: true,
      title: "Updates 2023",
      field: "Innovations",
      time: "12 hours",
      viewDetailLink: "",
      showViewDetail: false,
      backgroundImg:
        "https://th.bing.com/th/id/OIP.YDrTn77eWNhPCzmrPkOfyQHaE7?rs=1&pid=ImgDetMain",
      id: 126,
    },
    {
      isMustRead: false,
      title: "Updates 2023",
      field: "Innovations",
      time: "12 hours",
      viewDetailLink: "",
      showViewDetail: false,
      backgroundImg:
        "https://th.bing.com/th/id/OIP.YDrTn77eWNhPCzmrPkOfyQHaE7?rs=1&pid=ImgDetMain",
      id: 127,
    },
    {
      isMustRead: false,
      title: "Updates 2023",
      field: "Innovations",
      time: "12 hours",
      viewDetailLink: "",
      showViewDetail: false,
      backgroundImg:
        "https://th.bing.com/th/id/OIP.YDrTn77eWNhPCzmrPkOfyQHaE7?rs=1&pid=ImgDetMain",
      id: 128,
    },
  ]);

  function HandleNewsUpdateCardHover(id: number, isEnter: boolean) {
    setNewsAndUpdatesData((prev) => {
      const newCardData = prev.map((item) => {
        if (item.id === id) {
          if (isEnter) {
            item.showViewDetail = true;
          } else item.showViewDetail = false;
          return item;
        } else return item;
      });
      return newCardData;
    });
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 2,
    initialSlide: 0,
    navigator: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  let sliderRef: Slider | null = null;
  const next = () => {
    setIsLeftClicked(false);
    if (sliderRef) sliderRef.slickNext();
  };
  const previous = () => {
    setIsLeftClicked(true);
    if (sliderRef) sliderRef.slickPrev();
  };

  return (
    <section className={NewsUpdates.NewsUpdatesContainer}>
      <h2>News And Updates</h2>
      <div
        className={`${NewsUpdates.NewsUpdatesCardsContainer}  slider-container`}
      >
        <Slider
          {...settings}
          ref={(slider) => {
            if (slider) sliderRef = slider;
          }}
        >
          {NewsAndUpdatesData?.map((item, key) => {
            return (
              <div
                key={key}
                className={NewsUpdates.NewsUpdatesCardContainer}
                onMouseEnter={() => HandleNewsUpdateCardHover(item?.id, true)}
                onMouseLeave={() => HandleNewsUpdateCardHover(item?.id, false)}
              >
                <div
                  style={{
                    background: `url('${item?.backgroundImg}')`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                  className={`${NewsUpdates.NewsUpdatesCardImage} ${
                    item?.showViewDetail ? "blurTheBackground" : ""
                  }`}
                ></div>
                <button
                  className={NewsUpdates.NewsUpdatesViewDetailButton}
                  style={
                    !item?.showViewDetail
                      ? {
                          display: "none",
                        }
                      : {}
                  }
                >
                  View Detail
                </button>
                <button
                  className={NewsUpdates.NewsUpdatesTag}
                  style={
                    !item?.isMustRead
                      ? {
                          display: "none",
                        }
                      : {}
                  }
                >
                  Must Read
                </button>
                <div className={NewsUpdates.NewsUpdatesCardDesc}>
                  <h6>{item?.title}</h6>
                  <div className={NewsUpdates.NewsUpdatesCardDetails}>
                    <div className={NewsUpdates.NewsUpdatesCardDetail}>
                      <Image
                        src={
                          "https://cdn-icons-png.flaticon.com/512/10167/10167697.png"
                        }
                        height={20}
                        width={20}
                        alt="cardImg"
                      />
                      <h3>{item?.time}</h3>
                    </div>
                    <div className={NewsUpdates.NewsUpdatesCardDetail}>
                      <Image
                        src={
                          "https://cdn-icons-png.flaticon.com/512/10167/10167697.png"
                        }
                        height={20}
                        width={20}
                        alt="cardImg"
                      />
                      <h3>{item?.field}</h3>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
        <div className={NewsUpdates.SliderButtonContainer}>
          <div>
            <button
              style={
                isLeftClicked
                  ? { border: "4px solid rgb(230, 230, 230)" }
                  : { border: "4px solid white" }
              }
              onClick={previous}
            >
              <Image
                src="/ArrowLeftGrey.svg"
                width={25}
                height={25}
                alt="arrow"
              />
            </button>
            <button
              style={
                isLeftClicked
                  ? { border: "4px solid white" }
                  : { border: "4px solid rgb(230, 230, 230)" }
              }
              onClick={next}
            >
              <Image
                src="/ArrowRightGrey.svg"
                width={25}
                height={25}
                alt="arrow"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsAndUpdates;
