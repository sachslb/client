import React from "react";
import { assets } from "../assets/asset";
import { NavLink, Link } from "react-router-dom";

const Footer = () => {
  return (
    <div
      className="w-full  text-gray-800 overflow-x-hidden"
      style={{ fontFamily: "'Comic Sans MS', cursive, sans-serif" }}
    >
      <div className="flex flex-col sm:grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-10 py-10 px-6 sm:px-12">
        {/* Logo and Description Section */}
        <div>
          <img
            src={assets.logophoto3}
            className="mb-5 w-24 mx-auto sm:mx-0 rounded-full"
            alt="logo"
          />
          <p className="text-gray-700 text-center sm:text-left">
            Welcome to Sach Junior! A colorful world of joy and learning for
            your little ones. Shop toys, clothes, games, and more with us!
          </p>
        </div>

        {/* Navigation Links Section */}
        <div>
          <p className="text-lg font-bold text-center sm:text-left mb-4 text-pink-600">
            Sach Junior
          </p>
          <ul className="flex flex-col gap-2 text-sm text-center sm:text-left">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">About Us</li>
            <li className="hover:text-blue-600 cursor-pointer">Delivery</li>
            <li className="hover:text-blue-600 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-blue-600 cursor-pointer">SLB TECH</li>
          </ul>
        </div>

        {/* Contact Information Section */}
        <div>
          <p className="text-lg font-bold text-center sm:text-left mb-4 text-pink-600">
            Get in Touch
          </p>
          <ul className="flex flex-col gap-2 text-sm text-center sm:text-left">
            <li className="hover:text-blue-600 cursor-pointer">
              +91-1234567890
            </li>
            <li className="hover:text-blue-600 cursor-pointer">
              sachjunior@gmail.com
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className=" text-gray-700 text-center py-5">
        <p className="text-sm">
          Copyright © 2024 Sach Junior. All rights reserved.
        </p>
        <p className="text-sm font-bold text-gray-600">
          Developed by SLB TECH
        </p>
      </div>
    </div>
  );
};

export default Footer;


