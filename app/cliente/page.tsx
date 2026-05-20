"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

// Mock de produtos simulando uma pizzaria local de Juquiá
const PRODUTOS_MOCK = [
  { id: 1, nome: "Pizza Calabresa", preco: 45.00, desc: "Molho de tomate, mussarela, calabresa fatiada e cebola.", cat: "Pizzas 🍕" },
  { id: 2, nome: "Pizza Quatro Queijos", preco: 50.00, desc: "Mussarela, catupiry, provolone e gorgonzola.", cat: "Pizzas 🍕" },
  { id: 3, nome: "Coca-Cola 2L", preco: 11.00, desc: "Geladinha para acompanhar.", cat: "Bebidas 🥤" },
  { id: 4, nome: "Guaraná Antarctica 2L", preco: 9.00, desc: "O original do Brasil.", cat: "Bebidas 🥤" },
];

export default function ClientePage() {
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);

  // Calcula o total de itens no carrinho para o balãozinho do botão
  const totalItens = cart.reduce((acc, item: any) => acc + (item.quantity || 1), 0);

  return (
    <main className="min-h-screen bg-gray-50 pb-28">
      
      {/* Barra de Navegação Superior / Header */}
      <header className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4 shadow-sm z-10">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Entregar em</span>
            <h1 className="text-sm font-black text-gray-800 flex items-center gap-1">
              📍 Centro, Juquiá <span className="text-xs text-red-500">▼</span>
            </h1>
          </div>
          <Link href="/comerciante" className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold px-3 py-2 rounded-2xl transition-all">
            Painel Loja 🏪
          </Link>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-4 mt-6 space-y-6">
        
        {/* Banner de Boas-Vindas */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-6 text-white shadow-md shadow-orange-100">
          <h2 className="text-2xl font-black mb-1">Bateu a fome? 🍕</h2>
          <p className="text-sm opacity-90 font-medium">Os melhores lanches e pizzas da região direto na sua mesa.</p>
        </div>

        {/* Listagem de Produtos agrupados */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-gray-800">Cardápio Disponível</h3>
          
          <div className="grid gap-4">
            {PRODUTOS_MOCK.map((produto) => (
              <div 
                key={produto.id} 
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex justify-between items-center gap-4 hover:shadow-md transition-all duration-200"
              >
                <div className="flex-1 space-y-1">
                  <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-lg uppercase">
                    {produto.cat}
                  </span>
                  <h4 className="font-bold text-gray-800 text-base">{produto.nome}</h4>
                  <p className="text-xs text-gray-400 line-clamp-2 font-medium">{produto.desc}</p>
                  <p className="text-lg font-black text-gray-800 pt-1">
                    {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                </div>

                <button
                    onClick={() => {
                      (addToCart as any)({ id: produto.id, name: produto.nome, price: produto.preco });
                    }}
                  className="bg-red-50 hover:bg-red-100 text-red-600 font-black px-4 py-2.5 rounded-2xl text-sm transition-all active:scale-95 whitespace-nowrap"
                >
                  + Adicionar
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Botão Flutuante do Carrinho (Fica fixo embaixo igual app de celular) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 z-10">
        <div className="max-w-xl mx-auto">
          <Link href="/carrinho" className="block">
            <button className="w-full bg-red-500 hover:bg-red-600 active:scale-98 text-white font-black p-4 rounded-2xl shadow-lg shadow-red-100 flex justify-between items-center transition-all text-base">
              <div className="flex items-center gap-3">
                <span className="bg-red-700 text-white text-xs px-2.5 py-1 rounded-xl font-black">
                  {totalItens}
                </span>
                <span>Ver meu carrinho</span>
              </div>
              <span>🛒</span>
            </button>
          </Link>
        </div>
      </div>

    </main>
  );
}