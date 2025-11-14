import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContex } from '../context/ShopContex';
import { assets } from '../assets/asset';
import ReleatedProduct from '../components/ReleatedProduct';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { backendUrl } from '../../../admin/src/App';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContex);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState('');

  const fetchProductData = async () => {
    if (Array.isArray(products)) {
      const foundProduct = products.find(item => item._id === productId);
      if (foundProduct) {
        setProductData(foundProduct);
        setImage(foundProduct.image[0] || '');
        fetchReviews(); // Fetch reviews when product data is loaded
      } else {
        console.error(`Product with ID ${productId} not found.`);
        setProductData(null);
      }
    } else {
      console.error("Products is not an array:", products);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/${productId}/reviews`);
      setReviews(response.data.reviews || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleAddReview = async () => {
    if (newReview.trim()) {
      try {
        const response = await axios.post(`${backendUrl}/api/product/${productId}/review`, 
          { review: newReview },
          { headers: { 'Content-Type': 'application/json' } }
        );
        if (response.data.success) {
          setReviews(prev => [...prev, newReview]);
          setNewReview('');
          toast.success('Review added!');
        } else {
          toast.error('Failed to add review.');
        }
      } catch (error) {
        toast.error('Error adding review.');
      }
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  const handleAddToCart = () => {
    if (size) {
      setIsAdding(true);
      addToCart(productData._id, size);
      toast.success('Product added to cart!');
      setTimeout(() => setIsAdding(false), 500);
    } else {
      toast.error('Please select a size or color before adding to cart.');
    }
  };

  if (!productData) {
    return <div className='opacity-0'>Loading...</div>;
  }

  return (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Toast Container */}
      <ToastContainer />

      {/* Product Data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex flex-row sm:flex-col overflow-x-auto sm:overflow-y-scroll gap-3 sm:justify-normal sm:w-[18.7%] w-full'>
            {Array.isArray(productData.image) && productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
                alt={`Product Image ${index + 1}`}
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="Selected Product" />
          </div>
        </div>

        {/* Product Information */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            {[...Array(4)].map((_, index) => (
              <img src={assets.staricon} alt="Star" key={index} className="w-3.5" />
            ))}
            <img src={assets.staricon2} alt="Half Star" className="w-3.5" />
            <p className='pl-2'>(122)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 m:4/5 pb-2'>{productData.description}</p>

          {/* Size Selection */}
          {Array.isArray(productData.size) && productData.size.length > 0 && (
            <div className='flex flex-col gap-4 my-8'>
              <p>Select Size / Colour</p>
              <div className='flex gap-2 '>
                {productData.size.map((item, index) => (
                  <button
                    onClick={() => setSize(item)}
                    className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}
                    key={index}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <button
            onClick={handleAddToCart}
            className={`bg-black text-white px-8 py-3 text-sm ${isAdding ? 'animate-pulse' : ''}`}
          >
            ADD TO CART
          </button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>

      {/* Description and Review */}
      <div className='mt-10'>
        <h3 className='text-lg font-semibold'>Reviews</h3>
        <ul className='mt-4'>
          {reviews.map((review, index) => (
            <li key={index} className='border-b py-2'>{review}</li>
          ))}
        </ul>
        <div className='mt-4'>
          <textarea
            className='w-full border p-2'
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            placeholder='Write your review here...'
          ></textarea>
          <button onClick={handleAddReview} className='bg-blue-500 text-white px-4 py-2 mt-2'>Submit Review</button>
        </div>
      </div>

      {/* Display Related Product */}
      <ReleatedProduct category={productData.category} subCategory={productData.subCategory} />
    </div>
  );
};

export default Product;
