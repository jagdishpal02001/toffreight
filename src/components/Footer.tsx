import React from "react";
import footerStyles from "@/styles/footer.module.css";
import Image from "next/image";

function Footer() {
  return (
    <>
      <section className={footerStyles.footerHeader}>
        <div
          className={footerStyles.companyNameSection}
          style={{ placeSelf: "center" }}
        >
          <div className={footerStyles.companyName}>
            <Image width={120} height={44} src={"/Logo.svg"} alt="Logo" />
          </div>
        </div>
        {/* <LinkedList
          heading="Quick Links"
          linkArr={[
            { link: "", linkName: "Web Development" },
            { link: "", linkName: "Web Development" },
          ]}
        /> */}
        <div className={footerStyles.footerLinks}>
          <button>Tools</button>
          <button>Services</button>
          <button>Refrences</button>
          <button>About Us</button>
          <button>Contact Us</button>
          <button>Tracking</button>
        </div>
        <div className={footerStyles.getLatestOffers}>
          <div className={footerStyles.getLatestOfferHeading}>
            <h6>Get Latest Offers</h6>
            <Image
              src="https://cdn-icons-png.flaticon.com/512/14261/14261136.png"
              width={20}
              height={20}
              alt="icon"
            />
          </div>
          <div className={footerStyles.getLatestOfferInput}>
            <input type="text" placeholder="Enter Your Email" />
            <button>
              <Image
                src={"/Line.svg"}
                width={20}
                height={20}
                alt="ArrowRight"
              />
            </button>
          </div>
        </div>
      </section>
      <div className={footerStyles.footerDiscalimerParent}>
        <div className={footerStyles.footerDiscalimer}>
          <div className={footerStyles.supportLinks}>
            Copyright © 2025. All rights reserved
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
