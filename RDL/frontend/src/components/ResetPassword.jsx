import React, { useState } from 'react';  
import axios from 'axios';  
import { useParams, useNavigate } from 'react-router-dom';  
  
const ResetPassword = () => {  
  const { token } = useParams();  
  const [password, setPassword] = useState('');  
  const [confirmPassword, setConfirmPassword] = useState('');  
  const [message, setMessage] = useState('');  
  const [error, setError] = useState('');  
  const navigate = useNavigate();  
  
  const onSubmit = async (e) => {  
    e.preventDefault();  
    if (password !== confirmPassword) {  
      setError('Passwords do not match');  
      return;  
    }  
    try {  
      const res = await axios.post('http://localhost:9591/api/auth/reset-password', { token, password });  
      setMessage(res.data.msg);  
      setError('');  
      setTimeout(() => navigate('/login'), 2000);  
    } catch (err) {  
      setError(err.response ? err.response.data.msg : 'Error resetting password');  
      setMessage('');  
    }  
  };  
  
  return (  
    <div className='min-h-screen flex justify-center items-center bg-gray-200'>  
      <div className='w-md bg-gray-50 shadow-lg p-4 rounded-lg'>  
        <h2 className='font-bold text-2xl'>Reset Password</h2>  
        {error && <p className='text-red-500 font-medium'>{error}</p>}  
        {message && <p className='text-green-500 font-medium'>{message}</p>}  
        <form onSubmit={onSubmit}>  
          <div>  
            <label className='block mt-2 font-medium' htmlFor="password">New Password:</label>  
            <input  
              type="password"  
              placeholder="New Password"  
              name="password"  
              value={password}  
              onChange={(e) => setPassword(e.target.value)}  
              minLength="6"  
              required  
              className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"  
            />  
          </div>  
          <div>  
            <label className='block mt-2 font-medium' htmlFor="confirmPassword">Confirm Password:</label>  
            <input  
              type="password"  
              placeholder="Confirm Password"  
              name="confirmPassword"  
              value={confirmPassword}  
              onChange={(e) => setConfirmPassword(e.target.value)}  
              minLength="6"  
              required  
              className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"  
            />  
          </div>  
          <button type="submit" className='w-full mt-2 bg-blue-500 p-2 text-white font-medium hover:bg-blue-600 cursor-pointer rounded'>Reset Password</button>  
        </form>  
      </div>  
    </div>  
  );  
};  
  
export default ResetPassword;