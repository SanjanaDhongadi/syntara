'use client';

import { Provider } from 'react-redux';
import { store } from './store';
import { useEffect } from 'react';
import { hydrateCart } from './cartSlice';
import { ToastProvider } from '@/components/Toast';

function HydrateStore() {
  useEffect(() => {
    store.dispatch(hydrateCart());
  }, []);
  return null;
}

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <ToastProvider>
        <HydrateStore />
        {children}
      </ToastProvider>
    </Provider>
  );
}
