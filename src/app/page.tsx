import AmazingServices from "@/components/AmazingServices";
// import Carousel from "@/components/Carousel";
// import NewsAndUpdates from "@/components/NewsAndUpdates";
import SearchTab from "@/components/SearchTab";
import ServicesTab from "../app/services/page";
import ContactUs from "../app/contact-us/page";
import TechnologyDescriptionCards from "@/components/TechnologyDescriptionCards";
import BannerVideo from "@/components/BannerVideo";
import FreightNetwork from "@/components/FreightNetwork";
import ImageWTextBtn from "@/components/HelperComponents/ImageWTextBtn";

export default function Home() {
  return (
    <>
      <BannerVideo />
      {/* <Carousel /> */}
      <SearchTab />
      <AmazingServices />
      <FreightNetwork />
      <ServicesTab />
      <TechnologyDescriptionCards />
      <ImageWTextBtn img={"/images/cover/hapaggLloydShip.jpeg"} />
      {/* <NewsAndUpdates /> */}
      <ContactUs />
    </>
  );
}
