import React, { useState } from 'react';  
import axios from 'axios';  
import { Link } from 'react-router-dom';  
  
const ForgetPassword = () => {  
  const [email, setEmail] = useState('');  
  const [message, setMessage] = useState('');  
  const [error, setError] = useState('');  
  const [token, setToken] = useState('');  
  
  const onSubmit = async (e) => {  
    e.preventDefault();  
    try {  
      const res = await axios.post('http://localhost:9591/api/auth/forgot-password', { email });  
      setToken(res.data.token);  
      setMessage(res.data.msg);  
      setError('');  
    } catch (err) {  
      setError(err.response ? err.response.data.msg : 'Error sending reset email');  
      setMessage('');  
      setToken('');  
    }  
  };  
  
  return (  
    <div className='min-h-screen flex justify-center items-center bg-gray-200'>  
      <div className='w-md bg-gray-50 shadow-lg p-4 rounded-lg'>  
        <h2 className='font-bold text-2xl'>Forget Password</h2>  
        {error && <p className='text-red-500 font-medium'>{error}</p>}  
        {message && <p className='text-green-500 font-medium'>{message}</p>}  
        {token && (  
          <div className='mt-4'>  
            <p className='text-blue-500'>Reset Token: {token}</p>  
            <Link to={`/reset-password/${token}`} className='text-blue-600 hover:underline'>Click here to reset password</Link>  
          </div>  
        )}  
        <form onSubmit={onSubmit}>  
          <div>  
            <label className='block mt-2 font-medium' htmlFor="email">Email:</label>  
            <input  
              type="email"  
              placeholder="Email Address"  
              name="email"  
              value={email}  
              onChange={(e) => setEmail(e.target.value)}  
              required  
              className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"  
            />  
          </div>  
          <button type="submit" className='w-full mt-2 bg-blue-500 p-2 text-white font-medium hover:bg-blue-600 cursor-pointer rounded'>Send Reset Email</button>  
          <div className='w-full text-md font-thin text-blue-500'>  
            Remember your password? <Link className='hover:underline font-medium' to="/login">Login</Link>  
          </div>  
        </form>  
      </div>  
    </div>  
  );  
};  
  
export default ForgetPassword;