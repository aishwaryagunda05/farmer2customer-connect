import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle, FaEnvelope, FaPhoneAlt, FaIdCard, FaMapMarkerAlt, FaCity, FaHashtag } from 'react-icons/fa';
import axios from 'axios';

function FarmerProfile() {
  const navigate = useNavigate();
  const [farmer, setFarmer] = useState(null);

  useEffect(() => {
    const fetchFarmer = async () => {
      try {
        const token = localStorage.getItem('farmerToken');
        const res = await axios.get('http://localhost:5000/api/farmers/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFarmer(res.data);
        console.log("✅ Farmer fetched:", res.data);
      } catch (err) {
        console.error('Error fetching farmer profile:', err);
      }
    };

    fetchFarmer();
  }, []);

  if (!farmer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <p className="text-gray-500 text-lg italic">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12 flex justify-center">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-10">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-10">
          <FaUserCircle className="text-green-700 text-5xl" />
          <h1 className="text-4xl font-extrabold text-green-800 tracking-wide">Farmer Profile</h1>
        </div>

        {/* Profile Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-800">
          {/* Full Name */}
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaUserCircle className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Full Name</p>
              <p className="text-lg font-medium">{farmer.fullName}</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaEnvelope className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Email</p>
              <p className="text-lg font-medium">{farmer.email}</p>
            </div>
          </div>

          {/* Mobile */}
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaPhoneAlt className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Mobile</p>
              <p className="text-lg font-medium">{farmer.mobile}</p>
            </div>
          </div>

          {/* Aadhar */}
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaIdCard className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Aadhar</p>
              <p className="text-lg font-medium">{farmer.aadhar}</p>
            </div>
          </div>

          {/* Pincode */}
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaHashtag className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Pincode</p>
              <p className="text-lg font-medium">{farmer.pincode}</p>
            </div>
          </div>

          {/* State */}
          <div className="flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaCity className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">State</p>
              <p className="text-lg font-medium">{farmer.state}</p>
            </div>
          </div>

          {/* Address Line 1 */}
          <div className="sm:col-span-2 flex items-center space-x-3 border-b border-gray-200 pb-3">
            <FaMapMarkerAlt className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Address Line 1</p>
              <p className="text-lg font-medium">{farmer.addressLine1}</p>
            </div>
          </div>

          {/* Address Line 2 */}
          <div className="sm:col-span-2 flex items-center space-x-3">
            <FaMapMarkerAlt className="text-green-600 text-xl" />
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Address Line 2</p>
              <p className="text-lg font-medium">{farmer.addressLine2 || '-'}</p>
            </div>
          </div>
        </div>

        {/* Edit Profile Button */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => navigate('/farmers/profile/update')}
            className="bg-green-700 hover:bg-green-800 text-white px-10 py-3 rounded-2xl font-semibold text-lg shadow-lg transition"
            aria-label="Edit Profile"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default FarmerProfile;
