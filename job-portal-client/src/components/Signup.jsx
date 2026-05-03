import React, { useState } from 'react';
import { useAuth } from '../context/AuthProvider';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Please enter all fields: Name, Email, and Password.',
      });
      return;
    }

    const result = await signup(email, password, name);
    if (result.success) {
      Swal.fire({
        icon: 'success',
        title: 'Signup Successful!',
        text: 'You can now login with your credentials.',
      });
      navigate('/login');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Signup Failed',
        text: result.message,
      });
    }
  };

  return (
    <div className='h-screen w-full flex items-center justify-center bg-gray-100'>
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg">
        <form onSubmit={handleSignup} className="space-y-6">
          <h2 className="text-3xl font-bold text-center text-blue">Signup</h2>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded border focus:outline-none focus:ring-2 focus:ring-blue"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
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
            Signup
          </button>
          <p className="text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-blue font-bold">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
