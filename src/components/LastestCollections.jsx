import React, { useContext, useEffect, useState } from "react";
import { ShopContex } from "../context/ShopContex";
import Title from "./Title";
import ProductItem from "./ProductItem";

const LastestCollections = () => {

  
  const { products } = useContext(ShopContex);
  const [lastestProducts,setLastestProduct] = useState([]);

  useEffect(()=>{
        setLastestProduct(products.slice(0,10));
  },[products])


  return (
    <div className="my-10">
      <div className="text-center py-8 text-2xl">
        <Title text1={"LASTEST"} text2={"COLLECTION"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Handpicked with love – our latest baby collection brings joy, comfort, and style.
        </p>
      </div>

      {/* Rendering products */}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
      {
            lastestProducts.map((item,index)=>(
              <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
            ))
          }
      </div>
          
    </div>
  );
};

export default LastestCollections;
