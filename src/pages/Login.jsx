import React, { useContext, useEffect, useState } from 'react';
import { assets } from "../assets/asset";
import { ShopContex } from '../context/ShopContex';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const [currentState, setCurrentSate] = useState('Login')
  const {token , setToken , navigate , backendUrl} = useContext(ShopContex)

  const [name , setName] = useState('')
  const [password , setPassword] = useState('')
  const [email , setEmail] = useState('')

  const onSubmitHandler = async (event)=>{
      event.preventDefault();
      try {
        if (currentState === "Sign Up") {
           const response = await axios.post(backendUrl + '/api/user/register',{name,email,password})
           if (response.data.success) {
            setToken(response.data.token)
            localStorage.setItem('token', response.data.token)
           }else{
            toast.error(response.data.message)
           }
           

          
        } else{
          const response = await axios.post(backendUrl + '/api/user/login', {email,password})
          if (response.data.success) {
            setToken(response.data.token)
            localStorage.setItem('token', response.data.token)

          } else{
            toast.error(response.data.message)
          }
          

        }
      } catch (error) {
        console.log(error);
        toast.error(error.message)
        
      }
  }

  useEffect(()=>{
      if (token) {
        navigate('/')
      }
  },[token])

  return (
    <div>
  <form
    onSubmit={onSubmitHandler}
    className="flex flex-col items-center w-[90%] sm:max-w-lg m-auto mt-10 gap-6 text-gray-800 bg-white rounded-lg shadow-lg p-6"
    style={{
      fontFamily: "'Comic Sans MS', cursive, sans-serif",
      backgroundImage: `url(${assets.loginbg})`, // Replace with a real URL
      backgroundSize: "cover",
    }}
  >
    <div className="inline-flex items-center gap-2 mb-4 mt-6">
      <p className="text-4xl font-bold text-pink-500">{currentState}</p>
      <hr className="border-none h-[3px] w-12 bg-pink-500" />
    </div>
    {currentState === "Login" ? (
      ""
    ) : (
      <input onChange={(e)=>setName(e.target.value)} value={name}
        type="text"
        className="w-full px-3 py-3 border border-blue-300 rounded-lg bg-blue-50 text-blue-700 focus:ring-4 focus:ring-blue-200"
        placeholder="Your Name"
        required
      />
    )}
    <input onChange={(e)=>setEmail(e.target.value)} value={email}
      type="email"
      className="w-full px-3 py-3 border border-green-300 rounded-lg bg-green-50 text-green-700 focus:ring-4 focus:ring-green-200"
      placeholder="Your Email"
      required
    />
    <input onChange={(e)=>setPassword(e.target.value)} value={password}
      type="password"
      className="w-full px-3 py-3 border border-yellow-300 rounded-lg bg-yellow-50 text-yellow-700 focus:ring-4 focus:ring-yellow-200"
      placeholder="Your Password"
      required
    />
    <div className="w-full flex justify-between text-sm mt-[-8px] text-gray-600">
      {currentState === "Sign Up" ? (
        ""
      ) : (
        <p className="cursor-pointer hover:underline">Forgot your password?</p>
      )}
      {currentState === "Login" ? (
        <p
          onClick={() => setCurrentSate("Sign Up")}
          className="cursor-pointer text-pink-500 hover:underline"
        >
          Create Account
        </p>
      ) : (
        <p
          onClick={() => setCurrentSate("Login")}
          className="cursor-pointer text-blue-500 hover:underline"
        >
          Already have an account? Login
        </p>
      )}
    </div>

    <button className="bg-gradient-to-r from-pink-400 to-blue-400 text-white font-medium px-8 py-3 rounded-full shadow-lg hover:opacity-90">
      {currentState === "Login" ? "Login" : "Sign Up"}
    </button>
  </form>
</div>

  );
}

export default Login;
