import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import FarmerRegister from '../pages/FarmerRegister';
import CustomerRegister from '../pages/CustomerRegister';

function RegisterType() {
  const [selectedType, setSelectedType] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/register') {
      setSelectedType('');
    }
  }, [location]);

  const handleSelect = (type) => {
    setSelectedType(type);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      {selectedType === '' ? (
        <div className="bg-white p-12 rounded-3xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-extrabold text-center text-green-700 mb-8">
            Choose Your Registration Type
          </h2>

          <div className="flex flex-col space-y-8">
            <button
              onClick={() => handleSelect('farmer')}
              className="bg-green-600 text-white py-5 rounded-xl text-center text-xl font-semibold transition-transform transform hover:scale-105 hover:bg-green-700 shadow-lg"
            >
              <span className="block mb-2 text-3xl font-bold">🌾</span>
              <span className="block text-xl">Farmer Registration</span>
            </button>

            <button
              onClick={() => handleSelect('customer')}
              className="bg-green-600 text-white py-5 rounded-xl text-center text-xl font-semibold transition-transform transform hover:scale-105 hover:bg-green-700 shadow-lg"
            >
              <span className="block mb-2 text-3xl font-bold">🍽️</span>
              <span className="block text-xl">Customer Registration</span>
            </button>
          </div>

          {/* ✅ Login link inside box */}
          <div className="mt-8 text-center text-green-800 text-sm font-medium">
            Already registered?{' '}
            <Link to="/login" className="text-green-900 hover:underline font-semibold">
              Login here
            </Link>
          </div>
        </div>
      ) : selectedType === 'farmer' ? (
        <FarmerRegister />
      ) : (
        <CustomerRegister />
      )}
    </div>
  );
}

export default RegisterType;
