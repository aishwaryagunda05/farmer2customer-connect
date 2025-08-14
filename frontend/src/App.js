import React from 'react';
import './App.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomerProfile from './pages/CustomerProfile';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Cart from './pages/Cart';
import RegisterType from './components/RegisterType';
import FarmerRegister from './pages/FarmerRegister';
import CustomerRegister from './pages/CustomerRegister';
import { CartProvider } from './pages/CartContext';
import CheckOut from './pages/CheckOut';
import PaymentOptions from './pages/PaymentOptions';
import EditProfile from './pages/EditProfile';
import { SocketProvider } from './context/SocketContext';
import { AuthProvider, AuthContext } from './context/AuthContext';
import FarmerDashboardDev from './pages/FarmerDashboardDev';
import DevLogin from './pages/DevLogin';
import AddInventoryPage from './pages/Farmer/AddInventoryPage';
import MyInventoryPage from './pages/Farmer/MyInventoryPage';
import ProductPage from './pages/ProductPage';
import FarmerListPage from './pages/FarmerListPage';
import FarmerOrdersPage from './pages/Farmer/FarmerOrdersPage';
import Notifications from './pages/Notifications';
import FarmerLogin from './pages/FarmerLogin';
import CustomerLogin from './pages/CustomerLogin';
import ProfileRouter from './pages/ProfileRouter';
import CustomerOrdersPage from './pages/CustomerOrdersPage';
import CustomerDashboard from './pages/CustomerDashboard';
import PaidOrders from './pages/PaidOrders';
import TransactionsPage from './pages/TransactionsPage';
import FarmerProfile from './pages/FarmerProfile';
import EditFarmerProfile from './pages/EditFarmerProfile';
import { useContext } from 'react';
import ChatPage from './pages/ChatPage';


function InnerApp() {
  const { user } = useContext(AuthContext);

  return (
    <SocketProvider user={user}>
      <Router>
        <CartProvider>
          <Navbar />
          <ToastContainer
            position="top-right"
            autoClose={2000}
            hideProgressBar
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="light"
          />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login/customerlogin" element={<CustomerLogin />} />
            <Route path="/login/farmerlogin" element={<FarmerLogin />} />
            <Route path="/register" element={<RegisterType />} />
            <Route path="/register/farmer" element={<FarmerRegister />} />
            <Route path="/register/customer" element={<CustomerRegister />} />
            <Route path="/cart" element={<Cart />} />
           <Route path="/profile" element={<ProfileRouter />} />
            <Route path="/checkout" element={<CheckOut />} />
            <Route path="/payment-options" element={<PaymentOptions />} />
            <Route path="/edit-profile" element={<EditProfile />} />
            <Route path="/farmer/dashboard" element={<FarmerDashboardDev />} />
            <Route path="/farmer/orders" element={<FarmerOrdersPage />} />
                      <Route path="/farmer/profile" element={<FarmerProfile />} />
          <Route path="/farmers/profile/update" element={<EditFarmerProfile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/farmer/dev" element={<DevLogin />} />
            <Route path="/farmer/inventory" element={<AddInventoryPage />} />
            <Route path="/farmer/my-inventory" element={<MyInventoryPage />} />
            <Route path="/home/:categoryName" element={<ProductPage />} />
            <Route path="/home/:categoryName/:productName" element={<FarmerListPage />} />
              <Route path="/farmer/transactions" element={<TransactionsPage />} />
                  <Route path="/customer/paid-orders" element={<PaidOrders />} />
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/orders" element={<CustomerOrdersPage />} />
            <Route path="/farmer/chat" element={<ChatPage />} />
<Route path="/customer/chat" element={<ChatPage />} />


          </Routes>
        </CartProvider>
      </Router>
    </SocketProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  );
}

export default App;
