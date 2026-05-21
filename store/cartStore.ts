import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface Product {
  id: number;
  name: string;
  price: number;
  quantity?: number;
  category?: string;
  desc?: string;
}

export interface Pedido {
  id: string;
  itens: Product[];
  total: number;
  status: "Pendente" | "Preparando" | "Pronto pra retirada" | "Aceito pelo Entregador" | "A Caminho" | "Entregue";
  horario: string;
  formaPagamento: string;
  trocoPara?: string;
}

interface CartState {
  cart: Product[];
  pedidosLoja: Pedido[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  finalizarPedido: (formaPagamento: string, trocoPara?: string) => void;
  atualizarStatusPedido: (id: string, novoStatus: Pedido["status"]) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: [],
      pedidosLoja: [],

      addToCart: (product) =>
        set((state) => {
          const existingIndex = state.cart.findIndex((item) => item.id === product.id);
          if (existingIndex > -1) {
            const newCart = [...state.cart];
            newCart[existingIndex].quantity = (newCart[existingIndex].quantity || 1) + 1;
            return { cart: newCart };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ cart: [] }),

      finalizarPedido: (formaPagamento, trocoPara) =>
        set((state) => {
          if (state.cart.length === 0) return state;

          const total = state.cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
          const TAXA_ENTREGA = 5.0;

          const novoPedido: Pedido = {
            id: `#${Math.floor(1000 + Math.random() * 9000)}`,
            itens: state.cart,
            total: total + TAXA_ENTREGA,
            status: "Pendente",
            horario: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
            formaPagamento: formaPagamento,
            trocoPara: trocoPara || undefined,
          };

          return {
            pedidosLoja: [novoPedido, ...state.pedidosLoja],
            cart: [],
          };
        }),

      atualizarStatusPedido: (id, novoStatus) =>
        set((state) => ({
          pedidosLoja: state.pedidosLoja.map((p) =>
            p.id === id ? { ...p, status: novoStatus } : p
          ),
        })),
    }),
    {
     name: "juquia-delivery-storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) state.pedidosLoja = state.pedidosLoja || [];
      },


    }
  )
);