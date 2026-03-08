import { create } from 'zustand';
import { Intervention, Toast } from '@/types';

interface InterventionStore {
  activeInterventions: Intervention[];
  toasts: Toast[];
  addIntervention: (intervention: Intervention) => void;
  removeIntervention: (id: string) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

export const useInterventionStore = create<InterventionStore>((set) => ({
  activeInterventions: [],
  toasts: [],
  
  addIntervention: (intervention) => set((state) => ({
    activeInterventions: [...state.activeInterventions, intervention]
  })),
  
  removeIntervention: (id) => set((state) => ({
    activeInterventions: state.activeInterventions.filter(i => i.id !== id)
  })),
  
  addToast: (toast) => set((state) => ({
    toasts: [...state.toasts, { ...toast, id: Math.random().toString(36) }]
  })),
  
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter(t => t.id !== id)
  })),
}));
