import React, { useContext, useState, useEffect, useRef } from 'react'
import { assets } from '../assets/asset'
import { NavLink, Link } from 'react-router-dom'
import { ShopContex } from '../context/ShopContex'

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const [openProfile, setOpenProfile] = useState(false) // new state for dropdown
  const dropdownRef = useRef(null)

  const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContex)

  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    setOpenProfile(false)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenProfile(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className="flex items-center justify-between px-4 sm:px-8 py-4 shadow-md bg-white sticky top-0 z-50">
      {/* LOGO inside circle */}
      <Link to="/" className="flex items-center">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center ">
          <img
            src={assets.logophoto3}
            className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-full"
            alt="logo"
          />
        </div>
      </Link>

      {/* CENTER MENU */}
      <ul className="hidden sm:flex gap-8 text-sm font-medium text-gray-700">
        <NavLink to="/" className="hover:text-black">HOME</NavLink>
        <NavLink to="/collection" className="hover:text-black">MENU</NavLink>
        <NavLink to="/about" className="hover:text-black">ABOUT</NavLink>
        <NavLink to="/contact" className="hover:text-black">CONTACT</NavLink>
      </ul>

      {/* RIGHT ICONS */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <img
          onClick={() => setShowSearch(true)}
          src={assets.search}
          className="w-5 cursor-pointer"
          alt="search"
        />

        {/* Profile */}
        <div className="relative" ref={dropdownRef}>
          <img
            onClick={() => (token ? setOpenProfile(!openProfile) : navigate('/login'))}
            className="w-6 cursor-pointer"
            src={assets.profileicon}
            alt="profile"
          />

          {/* Dropdown */}
          {token && openProfile && (
            <div className="absolute right-0 mt-2 z-50">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-white border rounded-lg shadow-md text-gray-600">
                <p className="cursor-pointer hover:text-black">My Profile</p>
                <p onClick={() => { navigate('/orders'); setOpenProfile(false); }} className="cursor-pointer hover:text-black">Orders</p>
                <p onClick={logout} className="cursor-pointer hover:text-black">Logout</p>
              </div>
            </div>
          )}
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative">
          <img src={assets.carticon} className="w-6 min-w-6" alt="cart" />
          <p className="absolute -right-2 -bottom-2 w-5 h-5 flex items-center justify-center bg-black text-white rounded-full text-[10px] font-medium">
            {getCartCount()}
          </p>
        </Link>

        {/* Mobile Menu Button */}
        <img
          onClick={() => setVisible(true)}
          src={assets.menu}
          className="w-6 cursor-pointer sm:hidden"
          alt="menu"
        />
      </div>

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-lg transition-all duration-300 ${visible ? 'w-64' : 'w-0'} z-50 overflow-hidden`}
      >
        <div className="flex flex-col text-gray-700">
          <div onClick={() => setVisible(false)} className="flex items-center gap-3 p-4 cursor-pointer border-b">
            <img className="h-4 rotate-180" src={assets.cross} alt="close" />
            <p>Back</p>
          </div>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-100" to="/">HOME</NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-100" to="/collection">MENU</NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-100" to="/about">ABOUT</NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3 pl-6 border-b hover:bg-gray-100" to="/contact">CONTACT</NavLink>
        </div>
      </div>
    </div>
  )
}

export default Navbar
