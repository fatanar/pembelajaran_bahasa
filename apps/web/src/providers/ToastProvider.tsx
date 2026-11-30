'use client';

import React from 'react';
import { Toaster } from 'react-hot-toast';

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3500,
        style: {
          background: '#333',
          color: '#fff',
          borderRadius: '12px',
          fontWeight: 600,
        },
        success: {
          iconTheme: {
            primary: '#58cc02',
            secondary: '#fff',
          },
        },
        error: {
          iconTheme: {
            primary: '#ff4b4b',
            secondary: '#fff',
          },
        },
      }}
    />
  );
}

export default ToastProvider;
