import React, { useContext, useEffect, useState } from "react";
import { ShopContex } from "../context/ShopContex";
import { assets } from "../assets/asset";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContex);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [Category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");
  const [productsToShow, setProductsToShow] = useState(15);

  const toggleCategory = (e) => {
    const { value } = e.target;
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };
  
  const toggleSubCategory = (e) => {
    const { value } = e.target;
    setSubCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };
  
  const applyFilter = () => {
    let productsCopy = [...products]; // Create a shallow copy of the products array.
  
    // Search Filter
    if (showSearch && search.trim() !== "") {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
  
    // Category Filter
    if (Category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        Category.includes(item.category) // Ensure the property matches your product schema
      );
    }
  
    // Subcategory Filter
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }
  
    // Update the filtered products and limit display to 15 items
    setFilterProducts(productsCopy);
    setProductsToShow(15);
  };
  
  const sortProduct = () => {
    let fpCopy = [...filterProducts];

    switch (sortType) {
      case "low-high":
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    applyFilter();
  }, [Category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  useEffect(() => {
    setDisplayProducts(filterProducts.slice(0, productsToShow));
  }, [filterProducts, productsToShow]);

  const handleLoadMore = () => {
    setProductsToShow((prev) => prev + 10);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t px-5 md:px-10 lg:px-20">
      {/* Filter Option */}
      <div className="min-w-[200px]">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${
              showFilter ? "rotate-90" : ""
            } transition-transform`}
            src={assets.dropdown}
            alt="dropdown"
          />
        </p>

        {/* Category Filter */}
<div
  className={`border border-gray-300 pl-5 py-3 mt-6 ${
    showFilter ? "" : "hidden"
  } sm:block`}
>
  <p className="mb-3 text-sm font-medium">CATEGORIES</p>
  <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
    {["Clothes", "Shoes", "Toys"].map((category) => (
      <p key={category} className="flex gap-2">
        <input
          className="w-3"
          type="checkbox"
          value={category}
          onChange={toggleCategory}
        />
        {category}
      </p>
    ))}
  </div>
</div>


        {/* Subcategory Filter */}
        {/* Subcategory Filter */}
<div
  className={`border border-gray-300 pl-5 py-3 my-5 ${
    showFilter ? "" : "hidden"
  } sm:block`}
>
  <p className="mb-3 text-sm font-medium">TYPE</p>
  <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
    {["Twister", "Boys","Girls", "Sleepsuite"].map((subcategory) => (
      <label key={subcategory} className="flex items-center gap-2">
        <input
          className="w-3"
          type="checkbox"
          value={subcategory}
          onChange={toggleSubCategory}
        />
        {subcategory}
      </label>
    ))}
  </div>
</div>

      </div>

      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between items-center text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="border-2 border-gray-300 text-sm px-2"
          >
            <option value="relavent">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {displayProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>

        {/* Load More Button */}
        {displayProducts.length < filterProducts.length && (
          <div className="text-center mt-6">
            <button
              onClick={handleLoadMore}
              className="px-8 py-2 bg-black text-white text-sm rounded-md hover:bg-gray-800 transition duration-300"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;

