import React, { useState } from 'react';
import { useAuth } from '../context/AuthProvider';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome back!',
      });
      navigate('/', { replace: true });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: result.message,
      });
    }
  };

  return (
    <div className='h-screen w-full flex items-center justify-center bg-gray-100'>
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg">
        {user ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Logged in as: {user.displayName || user.email}</h2>
            <button 
              onClick={logout}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-6 rounded transition-all"
            >
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-6">
            <h2 className="text-3xl font-bold text-center text-blue">Login</h2>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded border focus:outline-none focus:ring-2 focus:ring-blue"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded border focus:outline-none focus:ring-2 focus:ring-blue"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue text-white font-bold py-3 rounded hover:bg-blue-700 transition-all"
            >
              Login
            </button>
            <p className="text-center text-sm text-gray-600">
              Don't have an account? <Link to="/signup" className="text-blue font-bold">Signup</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
