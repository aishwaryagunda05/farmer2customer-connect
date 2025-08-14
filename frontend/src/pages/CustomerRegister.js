import React, { useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function CustomerRegister() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
    district: '',
    state: ''
  });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/customers/register', formData);
      localStorage.setItem('customerToken', res.data.token);
      localStorage.setItem('customer', JSON.stringify(res.data.customer));
      login(res.data.customer, res.data.token, 'customer');
      toast.success(res.data.message || 'Registered successfully');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      if (err.response?.status === 409) {
        toast.warn("User already registered. Redirecting to login...");
        setTimeout(() => navigate("/login"), 3000);
      } else {
        toast.error(err.response?.data?.message || 'Registration failed');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center pt-5 pb-5 px-4">
      <div className="w-full max-w-2xl bg-white p-8 sm:p-12 shadow-2xl">
        <h2 className="text-3xl font-extrabold text-center text-green-700 mb-8">Customer Registration</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>

          {[
            { label: "Full Name", name: "fullName", type: "text" },
            { label: "Email", name: "email", type: "email" },
            { label: "Password", name: "password", type: "password" },
            { label: "Phone", name: "phone", type: "text" },
            { label: "Pincode", name: "pincode", type: "text" },
            { label: "Address Line 1", name: "addressLine1", type: "text" },
            { label: "Address Line 2", name: "addressLine2", type: "text" },
            { label: "District", name: "district", type: "text" },
            { label: "State", name: "state", type: "text" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-md font-medium text-gray-700 mb-1">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                className="w-full px-4 py-2 rounded-lg shadow-sm border focus:outline-none focus:ring-2 focus:ring-green-300"
                required={field.name !== 'addressLine2'}
              />
            </div>
          ))}

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              className="px-8 py-2 bg-green-600 text-white rounded-md text-lg font-semibold hover:bg-green-700 transition duration-300"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CustomerRegister;
