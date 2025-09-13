import React from "react";

import {
  ChooseUs,
  FeaturedStreams,
  Hero,
  HowtoUse,
  JoinCommunity,
  Marquee,
} from "../_components/Home/index.mjs";
import { Footer } from "../_components/index.mjs";

const page = () => {
  return (
    <div>
      <Hero />
      <Marquee />
      <FeaturedStreams />
      <ChooseUs />
      <HowtoUse />
      <JoinCommunity />
      <Footer />
    </div>
  );
};

export default page;
