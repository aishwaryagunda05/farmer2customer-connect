import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

function ProductPage() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { isAuthenticated, role } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/customers/products-by-category/${categoryName}`
        );
        setProducts(res.data);
      } catch (err) {
        console.error('❌ Error fetching products:', err);
      }
    };

    fetchProducts();
  }, [categoryName]);

  const handleProductClick = (productName) => {
    if (!isAuthenticated || role !== 'customer') {
      setSelectedProduct(productName);
      setShowAuthModal(true);
    } else {
      navigate(`/home/${categoryName}/${productName}`);
    }
  };

  const filteredProducts = products.filter((prod) =>
    prod.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 py-10 bg-green-50">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
        🛒 Products in {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
      </h2>

      {/* SEARCH BAR */}
      <div className="max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-5 py-3 border border-green-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
        />
      </div>

      {/* PRODUCT LIST */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 italic">No matching products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((prod, index) => (
            <div
              key={index}
              onClick={() => handleProductClick(prod.productName)}
              className="cursor-pointer bg-white p-6 rounded-xl shadow border border-green-200 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-green-800 mb-2">
                🍎 {prod.productName}
              </h3>
              <p className="text-gray-600">
                Available with {prod.totalFarmers} farmer(s)
              </p>
            </div>
          ))}
        </div>
      )}

      {/* LOGIN/REGISTER MODAL */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-80 text-center">
            <h2 className="text-xl font-bold text-green-800 mb-3">Login Required</h2>
            <p className="text-gray-700 mb-6">
              Please login or register to view farmers for{' '}
              <strong>{selectedProduct}</strong>.
            </p>
            <div className="flex justify-between">
              <button
                onClick={() => {
                  setShowAuthModal(false);
                  navigate('/login');
                }}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setShowAuthModal(false);
                  navigate('/register');
                }}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductPage;
