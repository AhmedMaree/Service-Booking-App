import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';

const BookingContext = createContext(null);

const getStorageKey = (userId) => `servenow_bookings_${userId}`;

export const useBookings = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBookings must be used inside BookingProvider');
  return ctx;
};

export const BookingProvider = ({ children }) => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user?.uid) {
      setBookings([]);
      return;
    }

    const savedBookings = localStorage.getItem(getStorageKey(user.uid));
    setBookings(savedBookings ? JSON.parse(savedBookings) : []);
  }, [user?.uid]);

  useEffect(() => {
    if (!user?.uid) return;
    localStorage.setItem(getStorageKey(user.uid), JSON.stringify(bookings));
  }, [bookings, user?.uid]);

  const addBooking = (booking) => {
    const newBooking = {
      id: crypto.randomUUID(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      ...booking,
    };

    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const value = useMemo(
    () => ({ bookings, addBooking }),
    [bookings]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
