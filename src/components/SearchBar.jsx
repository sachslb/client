import React, { useContext } from 'react';
import { ShopContex } from '../context/ShopContex';
import { assets } from '../assets/asset';
import { useNavigate, useLocation } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContex);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = () => {
    // Check if the current location is not /collection
    if (location.pathname !== '/collection') {
      navigate('/collection');
    }
  };

  return showSearch ? (
    <div className='border-t border-b bg-gray-50 text-center'>
      <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
        {/* Search Input */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 outline-none bg-inherit text-sm'
          type="text"
          placeholder='Search'
        />
        {/* Search Icon */}
        <img
          className='w-4 cursor-pointer'
          src={assets.search}
          onClick={handleSearch}
          alt="search"
        />
      </div>
      {/* Close Search Icon */}
      <img
        onClick={() => setShowSearch(false)}
        className='inline w-3 cursor-pointer'
        src={assets.cross}
        alt="close"
      />
    </div>
  ) : null;
};

export default SearchBar;
