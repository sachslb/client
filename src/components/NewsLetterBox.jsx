import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";


const NewsLetterBox = () => {
  const [email, setEmail] = useState("");
  const backendUrl  = import.meta.env.VITE_BACKEND_URL

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post( backendUrl + "/api/newsletter/subscribe", { email });
      if (response.data.success) {
        toast.success("Thank you for subscribing!");
        setEmail(""); // Clear input after successful submission
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="text-center bg-gradient-to-r from-pink-100 to-blue-100 py-10 px-4 sm:px-10 rounded-lg shadow-lg">
      <p className="text-2xl font-bold text-blue-800">
        Join our Fun Club and Get Upto 20% Off!
      </p>
      <p className="text-gray-600 mt-2">
        Sign up to receive exciting offers, updates, and fun activities just for kids!
      </p>
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col sm:flex-row items-center gap-3 mx-auto my-6 max-w-lg"
      >
        <input
          className="flex-1 px-4 py-3 text-sm border border-gray-300 rounded-full outline-none"
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white text-sm px-8 py-3 rounded-full transition-all"
        >
          SUBSCRIBE 🎉
        </button>
      </form>
      <p className="text-xs text-gray-500">
        We respect your privacy and promise not to spam you.
      </p>
      <hr className="mt-6 border-gray-300" />
    </div>
  );
};

export default NewsLetterBox;
