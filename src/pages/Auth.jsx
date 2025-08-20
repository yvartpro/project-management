import React, { useState } from 'react';
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { API } from "../api"
import { saveTokens } from "../auth"

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [token, setToken] =  useState("")
  const [showPassword, setShowPassword] = useState(false);

  
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
const handleSubmit = (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage("");

  const url = isLogin ? "/token/" : "/user/";
  const payload = {
    username: form.username,
    password: form.password
  };

  API.post(url, payload)
    .then(resp => {
      if (isLogin) {
        saveTokens(resp.data);
        navigate("/", { replace: true });
      } else {
        setIsLogin(true);
      }
    })
    .catch(err => {
      if (err.response) {
      console.log(err.response.data.detail)
        setMessage(err.response.data.detail);
      } else {
        setMessage(err.message);
      }
    })
    .finally(() => setLoading(false));
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-sky-100">
        <h2 className="text-2xl font-bold text-sky-500 mb-6 text-center">
          {isLogin ? 'Login' : 'Register'}
        </h2>
        
        {message && (<p className="mb-4 text-center text-sm text-red-500">{message}</p>)}
        { loading &&<p className="text-center text-sky-500">Please wait...</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
          <div>
          <div>
	  <label className="block text-sm font-medium text-gray-700">
	    Password
	  </label>
	    <div className="relative">
	      <input
	        type={showPassword ? "text" : "password"}
	        name="password"
	        value={form.password}
	        onChange={handleChange}
	        required
	        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:ring-sky-500 focus:border-sky-500 pr-10"
	      />
	      <button
	        type="button"
	        onClick={() => setShowPassword(!showPassword)}
	        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-sky-500 text-sm"
	      >
	        {showPassword ? "Hide" : "Show"}
	      </button>
	    </div>
	  </div>
          </div>
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 rounded-md transition"
          >
            <>{isLogin ? 'Login' : 'Register'}</>
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-600">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sky-500 font-medium hover:underline ml-1"
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
