import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import FarmerLogin from './FarmerLogin';
import CustomerLogin from './CustomerLogin';

function Login() {
  const [loginType, setLoginType] = useState('');
  const location = useLocation(); // detects current path

  // whenever URL changes to /login, reset to choose screen
  useEffect(() => {
    if (location.pathname === '/login') {
      setLoginType('');
    }
  }, [location]);

  if (loginType === 'farmer') {
    return <FarmerLogin onBack={() => setLoginType('')} />;
  }
  if (loginType === 'customer') {
    return <CustomerLogin onBack={() => setLoginType('')} />;
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="bg-white p-12 rounded-3xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center text-green-700 mb-8">
          Choose Your Login Type
        </h2>

        <div className="flex flex-col space-y-8">
          {/* Farmer Login Button */}
          <button
            onClick={() => setLoginType('farmer')}
            className="bg-green-600 text-white py-5 rounded-xl text-center text-xl font-semibold transition-transform transform hover:scale-105 hover:bg-green-700 shadow-lg"
          >
            <span className="block mb-2 text-3xl font-bold">🌾</span>
            <span className="block text-xl">Farmer Login</span>
          </button>

          {/* Customer Login Button */}
          <button
            onClick={() => setLoginType('customer')}
            className="bg-green-600 text-white py-5 rounded-xl text-center text-xl font-semibold transition-transform transform hover:scale-105 hover:bg-green-700 shadow-lg"
          >
            <span className="block mb-2 text-3xl font-bold">🍽️</span>
            <span className="block text-xl">Customer Login</span>
          </button>
        </div>

        {/* Extra links */}
        <div className="mt-8 flex flex-col items-center space-y-4 text-green-700 text-sm font-medium">
          <p>
            New User?{' '}
            <Link
              to="/register"
              className="text-green-900 hover:underline font-semibold"
            >
              Register Now
            </Link>
          </p>
          <Link
            to="/forgotpassword"
            className="text-green-900 hover:underline font-semibold"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
