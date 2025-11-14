import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/asset';
import NewsLetterBox from '../components/NewsLetterBox';

const Contact = () => {
  return (
    <div className="bg-[#f9f9f9] py-10">
      {/* Title Section */}
      <div className="text-center text-2xl md:text-3xl font-bold pt-10 border-t border-gray-200">
        <Title text1="GET IN TOUCH" text2="WITH US" />
      </div>

      {/* Content Section */}
      <div className="my-10 flex flex-col justify-center items-center md:grid md:grid-cols-2 gap-10 px-5 md:px-10 lg:px-28">
        <img
          className="w-full rounded-lg shadow-lg"
          src={assets.contact}
          alt="Contact Us"
        />
        <div className="flex flex-col justify-center items-center gap-6 text-center">
          <p className="font-bold text-xl md:text-2xl text-[#555]">Contact With Us</p>
          <p className="text-gray-600 text-base md:text-lg">
            Place : Bangalore, <br />
            Karnataka, India
          </p>
          <p className="text-gray-600 text-base md:text-lg">
            Tel: <span className="font-bold text-[#333]">123-456-7890</span> <br />
            Email: <span className="font-bold text-[#333]">admin@gmail.com</span>
          </p>
          <p className="font-bold text-xl md:text-2xl text-[#555]">Careers & Forever</p>
          <p className="text-gray-600 text-base md:text-lg">
            Learn more about our fun team and job openings!
          </p>
          <button className="bg-gradient-to-r from-pink-500 to-yellow-400 px-6 md:px-8 py-3 md:py-4 text-sm md:text-base text-white rounded-full shadow-md hover:scale-105 transition-all duration-500">
            Explore Jobs
          </button>
        </div>
      </div>

      {/* Newsletter Box */}
      <div className="bg-[#fff8e6] py-10 px-5 md:px-10 lg:px-28">
        <NewsLetterBox />
      </div>
    </div>
  );
};

export default Contact;

