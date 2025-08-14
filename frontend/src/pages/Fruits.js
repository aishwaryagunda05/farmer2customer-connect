import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Fruits() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [fruits, setFruits] = useState([]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const fruitImageMap = {
    apple: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg',
    mango: 'https://images.pexels.com/photos/5875696/pexels-photo-5875696.jpeg',
    watermelon: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg',
    banana: 'https://images.pexels.com/photos/532478/pexels-photo-532478.jpeg',
    papaya: 'https://images.pexels.com/photos/5945761/pexels-photo-5945761.jpeg',
    pomegranate: 'https://images.pexels.com/photos/5945641/pexels-photo-5945641.jpeg',
    grapes: 'https://images.pexels.com/photos/892670/pexels-photo-892670.jpeg',
    orange: 'https://images.pexels.com/photos/42059/background-berries-berry-42059.jpeg',
    guava: 'https://images.pexels.com/photos/1628776/pexels-photo-1628776.jpeg',
    muskmelon: 'https://images.pexels.com/photos/691162/pexels-photo-691162.jpeg',
    kiwi: 'https://images.pexels.com/photos/616834/pexels-photo-616834.jpeg',
    pineapple: 'https://images.pexels.com/photos/615705/pexels-photo-615705.jpeg',
  };

  useEffect(() => {
    const fetchFruits = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/farmer/inventory/available/fruits');
        setFruits(res.data);
      } catch (err) {
        console.error('❌ Failed to fetch fruits:', err);
      }
    };

    fetchFruits();
  }, []);

  const filteredFruits = fruits.filter((fruit) =>
    fruit.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 relative">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="absolute top-4 left-4 z-10">
        <button onClick={toggleSidebar} className="text-3xl text-gray-600">
          <FaBars />
        </button>
      </div>

      <div className="mb-10 flex justify-center">
        <input
          type="text"
          placeholder="Search for fruits..."
          className="w-full max-w-md p-4 rounded-2xl shadow-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {filteredFruits.map((fruit, idx) => {
          const name = fruit.productName.toLowerCase();
          const image = fruitImageMap[name] || 'https://via.placeholder.com/150';
          return (
            <Link to={`/products/${name}`} key={idx}>
              <div
                className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer"
              >
                <img
                  src={image}
                  alt={name}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h2 className="text-lg font-semibold text-gray-800 capitalize">{name}</h2>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Fruits;
