import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/asset";
import NewsLetterBox from "../components/NewsLetterBox";

const About = () => {
  return (
    <div className="bg-[#f9f9f9] py-10">
      {/* Title Section */}
      <div className="text-2xl md:text-3xl font-bold text-center pt-8 border-t border-gray-200">
        <Title text1="ABOUT" text2="US" />
      </div>

      {/* About Section */}
      <div className="my-10 flex flex-col md:flex-row gap-10 px-5 md:px-10 lg:px-28">
        <img
          className="w-full rounded-lg shadow-lg md:max-w-[450px]"
          src={assets.about}
          alt="About Us"
        />
        <div className="flex flex-col justify-center gap-6 text-gray-700 md:w-2/4">
          <p className="text-sm md:text-base leading-relaxed">
            Welcome to <b>SACH JUNIOR</b> – your one-stop destination for all
            things baby! We know how special your little one is, and that’s why we
            bring you safe, comfortable, and stylish baby products that parents
            can trust. From soft clothing to playful toys and everyday essentials,
            every item in our shop is chosen with love and care.
          </p>
          <p className="text-sm md:text-base leading-relaxed">
            Our journey started with a simple mission: to make parenting easier
            and more joyful. We are passionate about providing products that are
            gentle on babies, made from quality materials, and designed to bring
            smiles to both babies and parents. Because for us, it’s not just about
            selling products – it’s about being a small part of your baby’s
            beautiful journey.
          </p>
          <b className="text-gray-800 text-lg">Our Mission</b>
          <b className="text-sm md:text-base leading-relaxed font-normal">
            Our mission is to deliver safe, high-quality, and affordable baby
            essentials that bring comfort to your little one and peace of mind to
            you. We aim to be a trusted partner for parents, offering thoughtful
            designs, reliable quality, and products made with love.
          </b>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="text-xl md:text-2xl font-bold text-center py-4">
        <Title text1="WHY" text2="CHOOSE US" />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20 gap-5 px-5 md:px-10 lg:px-28">
        <div className="border bg-white px-6 md:px-10 py-8 sm:py-16 flex flex-col gap-4 rounded-lg shadow-md">
          <b className="text-lg text-[#414141]">Quality Assurance:</b>
          <p className="text-gray-600">
            Every product is carefully selected and tested to ensure it is safe,
            durable, and perfect for your little one’s comfort and wellbeing.
          </p>
        </div>
        <div className="border bg-white px-6 md:px-10 py-8 sm:py-16 flex flex-col gap-4 rounded-lg shadow-md">
          <b className="text-lg text-[#414141]">Convenience:</b>
          <p className="text-gray-600">
            Shop everything your baby needs in one place – from clothing to toys –
            with a smooth and hassle-free online shopping experience.
          </p>
        </div>
        <div className="border bg-white px-6 md:px-10 py-8 sm:py-16 flex flex-col gap-4 rounded-lg shadow-md">
          <b className="text-lg text-[#414141]">Exceptional Customer Service:</b>
          <p className="text-gray-600">
            We are always here for you – our friendly support team is ready to
            help with questions, orders, and making your shopping stress-free.
          </p>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-[#fff8e6] py-10 px-5 md:px-10 lg:px-28">
        <NewsLetterBox />
      </div>
    </div>
  );
};

export default About;
