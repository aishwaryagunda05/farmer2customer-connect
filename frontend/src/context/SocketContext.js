import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();
export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children, user }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!user) return;

    const newSocket = io('http://localhost:5000', {
      withCredentials: true,
    });

    newSocket.on('connect', () => {
      console.log('✅ Connected to socket:', newSocket.id);
      
      if (user.role === 'customer') {
        newSocket.emit('register_customer', user.id);
        console.log('🔁 Registering customer socket with ID:', user.id);
      } else if (user.role === 'farmer') {
        newSocket.emit('register_farmer', user.id);
        console.log('🔁 Registering farmer socket with ID:', user.id);
      }
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
      console.log('❌ Socket disconnected');
    };
  }, [user]);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};