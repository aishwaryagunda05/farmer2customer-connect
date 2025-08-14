import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaBox, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

function CustomerOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('customerToken');
        const res = await axios.get('http://localhost:5000/api/customers/my-orders', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrders(res.data);
      } catch (err) {
        console.error('❌ Error fetching customer orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-3xl font-bold text-green-700 text-center mb-8">✅ Paid Orders</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">🛒 You don’t have any paid orders yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md border border-gray-200 rounded-lg p-5 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-green-800 mb-2">
                <FaBox className="inline mr-2" />
                {order.productName}
              </h3>
              <p className="text-gray-700 text-sm mb-1">
                <strong>Quantity:</strong> {order.quantity}
              </p>
              <p className="text-gray-700 text-sm mb-1">
                <strong>Status:</strong>{' '}
                <span className="font-medium text-green-600">
                  {order.status}
                </span>
              </p>
              <p className="text-gray-700 text-sm mb-1">
                <FaCalendarAlt className="inline mr-2" />
                Ordered on: {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <p className="text-gray-700 text-sm mb-1">
                <FaMapMarkerAlt className="inline mr-2" />
                Farmer Location: {order.farmerAddress}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                👨‍🌾 Farmer: {order.farmerName} <br />
                📞 {order.farmerPhone}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomerOrdersPage;
