import React from "react";
import { assets } from "../assets/asset";

const Hero2 = () => {
  const images = assets.banner2; // Assuming assets.banner2 is a single image URL

  return (
    <div className="relative w-full h-[150px] sm:h-[200px] md:h-[250px] lg:h-[300px] overflow-hidden">
      <img
        src={images}
        alt="Secondary Banner"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default Hero2;

