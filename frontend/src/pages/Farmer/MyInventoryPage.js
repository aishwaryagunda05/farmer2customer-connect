import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaTrash } from 'react-icons/fa';

function MyInventoryPage() {
  const [inventory, setInventory] = useState([]);
  const [editStates, setEditStates] = useState({}); // track edits { productId: { quantity, pricePerUnit } }
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('farmerToken');
      const response = await axios.get('http://localhost:5000/api/farmer/inventory/my-products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setInventory(response.data);
      // Initialize editStates for each product
      const initialEdits = {};
      response.data.forEach((p) => {
        initialEdits[p.productId] = {
          quantity: p.quantity,
          pricePerUnit: p.pricePerUnit,
        };
      });
      setEditStates(initialEdits);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Error fetching inventory:', error);
      toast.error("Failed to load inventory");
    }
  };

  const handleInputChange = (productId, field, value) => {
    if (field === 'quantity' && (value === '' || /^[0-9\b]+$/.test(value))) {
      // only numbers allowed for quantity
      setEditStates((prev) => ({
        ...prev,
        [productId]: { ...prev[productId], quantity: value === '' ? '' : parseInt(value, 10) },
      }));
    } else if (field === 'pricePerUnit') {
      // price can be decimal or empty
      setEditStates((prev) => ({
        ...prev,
        [productId]: { ...prev[productId], pricePerUnit: value },
      }));
    }
  };

  const updateProduct = async (productId) => {
    try {
      const token = localStorage.getItem('farmerToken');
      const { quantity, pricePerUnit } = editStates[productId];

      if (quantity <= 0 || pricePerUnit <= 0 || isNaN(quantity) || isNaN(pricePerUnit)) {
        toast.error("Please enter valid quantity and price.");
        return;
      }

      await axios.put(
        `http://localhost:5000/api/farmer/inventory/update-product/${productId}`,
        { quantity, pricePerUnit },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Product updated successfully");
      fetchInventory();
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error("Failed to update product");
    }
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem('farmerToken');
      await axios.delete(`http://localhost:5000/api/farmer/inventory/delete-product/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Product deleted successfully");
      fetchInventory();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="min-h-screen px-8 py-10 bg-green-50">
      <h2 className="text-3xl font-extrabold text-center mb-10 text-green-800">
        📦 My Inventory
      </h2>

      {loading ? (
        <p className="text-center text-gray-600 italic">Loading inventory...</p>
      ) : inventory.length === 0 ? (
        <p className="text-center text-gray-500 italic">No inventory items added yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {inventory.map((item) => {
            const editState = editStates[item.productId] || {};
            const totalPrice =
              editState.quantity && editState.pricePerUnit
                ? (editState.quantity * editState.pricePerUnit).toFixed(2)
                : (item.totalPrice || 0).toFixed(2);

            return (
              <div
                key={item._id}
                className="bg-white rounded-lg shadow-md p-6 border border-green-300 hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold text-green-900 mb-4">{item.productName || 'Unknown Product'}</h3>

                  <label className="block mb-2 text-gray-700 font-medium">
                    Price/Unit (₹)
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                      value={editState.pricePerUnit || ''}
                      onChange={(e) => handleInputChange(item.productId, 'pricePerUnit', e.target.value)}
                    />
                  </label>

                  <label className="block mb-2 text-gray-700 font-medium">
                    Quantity
                    <input
                      type="number"
                      min="0"
                      className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                      value={editState.quantity || ''}
                      onChange={(e) => handleInputChange(item.productId, 'quantity', e.target.value)}
                    />
                  </label>

                  <p className="mt-3 text-gray-800 font-semibold">
                    Total Price: ₹{totalPrice}
                  </p>
                </div>

             <div className="mt-6 flex justify-between items-center">
  <button
    onClick={() => updateProduct(item.productId)}
    title="Update Product"
    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-xs font-semibold drop-shadow-md"
  >
    Update
  </button>

  <button
    onClick={() => deleteProduct(item.productId)}
    title="Delete Product"
    className="bg-green-600 hover:bg-green-700 text-white p-1 rounded-full"
    style={{ width: 24, height: 24, display: 'flex', justifyContent: 'center', alignItems: 'center' }}
  >
    <FaTrash size={12} />
  </button>
</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyInventoryPage;
