import React from "react";
import ShowcaseSection from "./ShowcaseSection";
import { showcaseSections } from "../assets/data/showcaseData";

const AllShowcase = () => {
  return (
    <>
      {showcaseSections.map((item, index) => (
        <ShowcaseSection key={index} {...item} />
      ))}
    </>
  );
};

export default AllShowcase;
