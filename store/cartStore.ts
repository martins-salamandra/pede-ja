import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// Ajuste a interface abaixo se você tiver mais campos no seu sistema
export interface Pedido {
  id: number;
  status: string;
  total: number;
}

interface CartState {
  pedidosLoja: Pedido[];
  atualizarStatusPedido: (id: number, status: string) => void;
  // Adicione outras funções aqui se precisar, ex: addToCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      pedidosLoja: [],
      
      atualizarStatusPedido: (id, status) => 
        set((state) => ({
          pedidosLoja: state.pedidosLoja.map((p) => 
            p.id === id ? { ...p, status } : p
          ),
        })),
    }),
    {
      name: "juquia-delivery-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);