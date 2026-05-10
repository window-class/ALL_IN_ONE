import React, { useState } from 'react'; 
import axios from 'axios'; 
import { Link, useNavigate } from 'react-router-dom'; 
import { useAuth } from '../App'; // Import useAuth hook 
 
const Login = () => { 
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '' 
  }); 
  const [error, setError] = useState(null); 
  const navigate = useNavigate(); 
  const { loginUser } = useAuth(); // Get loginUser function from context 
 
  const { email, password } = formData; 
 
  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value }); 
 
  const onSubmit = async e => { 
    e.preventDefault(); 
 
    try { 
      const res = await axios.post('http://localhost:8080/api/auth/login', { 
        email, 
        password 
      }); 
      console.log('Login successful:', res.data); 
      const success = await loginUser(res.data.token); 
      if (success) { 
        navigate('/'); // Redirect to homepage
      } else { 
        setError('Login successful but failed to fetch user data.'); 
      } 
 
    } catch (err) { 
      console.error('Login error:', err.response ? err.response.data : err.message); 
      setError(err.response ? err.response.data.msg || 'Login failed' : 'Login failed'); 
      setTimeout(()=>{window.location.reload();}, 5000);
    } 
  }; 
 
  return ( 
    <div className='min-h-screen flex justify-center items-center bg-blue-400'>
      <div className='w-md p-4 bg-gray-50 shadow-lg rounded'> 
      <h2 className='p-2 text-2xl font-bold'>Login</h2> 
      {error && <p className='text-red-500'>{error}</p>} 
      <form onSubmit={e => onSubmit(e)}> 
        <div> 
          <label className='block mt-2 font-medium text-gray-800' htmlFor="email">Email</label> 
          <input
            className='w-full p-2 font-medium text-gray-800 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded' 
            type="email" 
            placeholder="Email Address" 
            name="email" 
            value={email} 
            onChange={e => onChange(e)} 
            required 
          /> 
        </div> 
        <div> 
          <label className='block mt-2 font-medium text-gray-800' htmlFor="password">Password</label> 
          <input
            className='w-full p-2 font-medium text-gray-800 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded' 
            type="password" 
            placeholder="Password" 
            name="password" 
            value={password} 
            onChange={e => onChange(e)} 
            minLength="6" 
            required 
          /> 
        </div> 
        <button type="submit" className='mt-2 w-full p-2 cursor-pointer font-medium text-white bg-green-500 hover:bg-green-600 hover:shadow-md rounded'>Login</button>
        <div className='w-full text-md font-thin text-blue-500'>
        if no account Please <Link className='hover:underline font-medium' to="/register">register</Link>
        </div> 
      </form> 
    </div> 
    </div>
  )
}
 
export default Login; 