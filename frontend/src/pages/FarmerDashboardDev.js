import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiPackage,
  FiClipboard,
  FiDollarSign,
  FiRepeat,
  FiGlobe,
} from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { toast } from 'react-toastify';

function FarmerDashboard() {
  const socket = useSocket();
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);
  const [pendingOrder, setPendingOrder] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    if (!socket) return;

    socket.on('order_placed', (data) => {
      setPendingOrder(data);
    });

    return () => socket.off('order_placed');
  }, [socket]);

  const handleResponse = (status) => {
    socket.emit('order_response', {
      customerId: pendingOrder.customerId,
      product: pendingOrder.product,
      status,
      orderId: pendingOrder.orderId,
    });

    toast.success(`✅ You ${status}ed the order`);
    setPendingOrder(null);
  };

  const menuItems = [
    {
      title: 'Add / Update Inventory',
      icon: <FiPackage size={40} />,
      path: '/farmer/inventory',
      color: 'bg-green-700',
    },
    {
      title: 'My Inventory',
      icon: <FiClipboard size={40} />,
      path: '/farmer/my-inventory',
      color: 'bg-indigo-600',
    },
    {
      title: 'View Orders',
      icon: <FiClipboard size={40} />,
      path: '/farmer/orders',
      color: 'bg-blue-500',
    },
    {
      title: 'View Earnings',
      icon: <FiDollarSign size={40} />,
      path: '/farmer/earnings',
      color: 'bg-green-500',
    },
    {
      title: 'View Transactions',
      icon: <FiRepeat size={40} />,
      path: '/farmer/transactions',
      color: 'bg-yellow-600',
    },
  ];

  return (
    <div
      className="min-h-screen bg-green-50 px-10 py-12 relative"
      style={{ fontFamily: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif` }}
    >
      {/* Header */}
      <header className="flex justify-between items-center mb-12 max-w-7xl mx-auto">
        <h1 className="text-4xl font-semibold text-green-900 tracking-tight">
          Welcome,{' '}
          <span className="text-green-700 font-bold">{user?.fullName || 'Farmer'}</span>
        </h1>

        <div className="flex items-center gap-6">
          {/* Language Toggle */}
          <div className="relative">
            <button
              onClick={() => {
                const elem = document.getElementById('google_translate_element');
                if (elem) {
                  elem.style.display = elem.style.display === 'none' ? 'block' : 'none';
                }
              }}
              className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-5 py-2 rounded-full shadow-md transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              title="Change Language"
            >
              <FiGlobe className="text-xl" />
              <span className="font-semibold hidden sm:inline">Language</span>
            </button>
            <div
              id="google_translate_element"
              className="absolute right-0 mt-2 bg-white border border-gray-300 rounded-md shadow-lg z-20"
              style={{ display: 'none' }}
            ></div>
          </div>
        </div>
      </header>

      {/* Order Notification */}
      {pendingOrder && (
        <section className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto mb-10 text-center border border-green-300">
          <p className="font-semibold text-lg text-green-800">New Order Received</p>
          <p className="mt-2 text-gray-700 text-xl font-medium">
            {pendingOrder.quantity} × {pendingOrder.product}
          </p>
          <div className="mt-6 flex justify-center gap-6">
            <button
              onClick={() => handleResponse('accept')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-green-700 transition"
            >
              Accept
            </button>
            <button
              onClick={() => handleResponse('reject')}
              className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-red-600 transition"
            >
              Reject
            </button>
          </div>
        </section>
      )}

      {/* Dashboard Menu Cards */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(item.path)}
            className={`h-64 rounded-3xl shadow-xl text-white flex flex-col items-center justify-center space-y-4 transform transition-transform duration-300 hover:scale-[1.05] ${item.color} focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-green-400`}
            aria-label={item.title}
          >
            {item.icon}
            <span className="text-2xl font-semibold text-center drop-shadow-md">{item.title}</span>
          </button>
        ))}
      </main>
    </div>
  );
}

export default FarmerDashboard;
