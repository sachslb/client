import React, { useContext } from "react";
import { ShopContex } from "../context/ShopContex";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContex);

  return (
    <Link
      to={`/product/${id}`}
      className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
      aria-label={`View details of ${name}`}
    >
      <div className="overflow-hidden rounded-t-lg">
        <img
          src={image[0]}
          alt={name}
          className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <p className="text-gray-800 text-sm font-medium truncate">{name}</p>
        <p className="text-gray-600 text-sm font-semibold">
          {currency}
          {price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;

