import React, { useState, useEffect } from 'react';
import { assets } from '../assets/asset';

const Hero = () => {
  const images = [
    assets.hero,   // Replace with baby shop banner 1
    assets.hero2,  // Replace with baby shop banner 2
    assets.hero3,  // Replace with baby shop banner 3
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex flex-col sm:flex-row w-full h-auto">
      {/* LEFT SECTION - Hidden on mobile */}
      <div className="hidden sm:flex w-full sm:w-1/2 items-center justify-center px-6 py-10 bg-pink-50">
        <div className="text-[#1f1f1f] max-w-lg text-center sm:text-left">
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <p className="w-8 md:w-11 h-[2px] bg-pink-500"></p>
            <p className="font-semibold text-sm sm:text-base text-pink-500 uppercase tracking-wider">
              For Your Little Ones
            </p>
          </div>
          <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#1f1f1f] leading-tight py-4">
            Sach Junior – Love & Care
          </h1>
          <p className="text-base text-gray-600 mb-6">
            Explore adorable baby clothes, toys, and essentials. Perfect comfort & style for your little bundle of joy!
          </p>
          <button className="bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition duration-300">
            Shop Now
          </button>
        </div>
      </div>

      {/* RIGHT SECTION - Image Slider */}
      <div className="w-full sm:w-1/2 relative overflow-hidden h-[280px] sm:h-[400px] lg:h-[500px]">
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {images.map((image, index) => (
            <img
              key={index}
              className="w-full h-[280px] sm:h-[400px] lg:h-[500px] object-cover flex-shrink-0 rounded-l-3xl"
              src={image}
              alt={`Slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white text-xl px-3 py-1 rounded-full hover:bg-opacity-60 transition"
          onClick={() =>
            setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
          }
        >
          &#8249;
        </button>
        <button
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white text-xl px-3 py-1 rounded-full hover:bg-opacity-60 transition"
          onClick={() => setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)}
        >
          &#8250;
        </button>
      </div>
    </div>
  );
};

export default Hero;









