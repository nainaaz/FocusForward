'use client';

import React, { useEffect } from 'react';
import { useInterventionStore } from '@/stores/interventionStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useInterventionStore();
  
  useEffect(() => {
    toasts.forEach(toast => {
      const timer = setTimeout(() => {
        removeToast(toast.id);
      }, toast.duration);
      return () => clearTimeout(timer);
    });
  }, [toasts, removeToast]);
  
  const typeStyles = {
    info: 'border-cyan-500/50 bg-cyan-500/10 shadow-cyan-500/20',
    success: 'border-teal-500/50 bg-teal-500/10 shadow-teal-500/20',
    warning: 'border-amber-500/50 bg-amber-500/10 shadow-amber-500/20',
    error: 'border-red-500/50 bg-red-500/10 shadow-red-500/20',
  };
  
  return (
    <div className="fixed top-20 right-6 z-50 space-y-3 max-w-sm">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`glass border-l-4 p-4 rounded-xl shadow-2xl animate-slide-in ${typeStyles[toast.type]}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-sm text-slate-200 leading-relaxed">{toast.message}</p>
            </div>
            <button 
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-200 transition-colors duration-200 flex-shrink-0"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
