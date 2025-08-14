// src/pages/DevLogin.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function DevLogin() {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate login as a farmer (store in localStorage)
    localStorage.setItem('token', 'mock-farmer-token');
    localStorage.setItem('userRole', 'farmer');
    localStorage.setItem('userName', 'Dev Farmer');

    // Redirect to dashboard after setting values
    navigate('/farmer/dashboard');
  }, [navigate]);

  return <h2>Logging in as Farmer...</h2>;
}

export default DevLogin;