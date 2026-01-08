import React from "react";
import Link from "next/link";
import LinkListStyle from "@/styles/linkedList.module.css";

function LinkedList({
  heading,
  linkArr,
}: {
  heading: string;
  linkArr: {
    link: string;
    linkName: string;
  }[];
}) {
  return (
    <div className={LinkListStyle.LinkListContainer}>
      <h4>{heading}</h4>
      <div className={LinkListStyle.LinksContainer}>
        {linkArr?.map((item, ind) => {
          return (
            <Link key={ind} href={item?.link}>
              {item?.linkName}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default LinkedList;
