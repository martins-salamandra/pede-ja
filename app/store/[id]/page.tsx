"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

// Usando exatamente o tipo Product da sua store para evitar conflitos de ID number/string
import { Product } from "@/store/cartStore";

export default function StorePage() {
  // Pegando apenas as funções reais que existem na sua store
  const { cart, addToCart, removeFromCart } = useCartStore();

  // Fazendo o cálculo do total manualmente usando o reduce original que você já tinha,
  // mas tratando a quantidade caso exista no tipo
  const total = cart.reduce(
    (sum: number, item: any) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  // Calcula o total de itens somando as quantidades
  const quantidadeItens = cart.reduce((acc: number, item: any) => acc + (item.quantity || 1), 0);

  return (
    <main className="min-h-screen bg-gray-100 p-4 pb-12">

      {/* CARD DO HEADER DO RESTAURANTE */}
      <div className="bg-white rounded-3xl p-6 shadow mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              Pizzaria do Centro 🍕
            </h1>
            <p className="text-xs font-bold text-emerald-600 mt-1 flex items-center gap-1">
              <span className="animate-ping inline-block w-2 h-2 rounded-full bg-emerald-500"></span> Aberto agora
            </p>
          </div>

          {/* Atalho no topo para ir ao carrinho */}
          <Link href="/carrinho" className="bg-slate-900 text-white px-4 py-2.5 rounded-2xl font-bold text-xs hover:bg-slate-800 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm">
            🛒 {quantidadeItens} ❯
          </Link>
        </div>
      </div>

      {/* LISTA DE PRODUTOS PARA COMPRA */}
      <div className="space-y-3 mb-6">
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider pl-1">Cardápio do Dia</h3>

        {/* Produto 1 - ID como NUMBER (1) */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="font-bold text-sm text-gray-800">Pizza Calabresa</h2>
            <p className="text-xs font-black text-gray-500 mt-0.5">R$ 45,00</p>
          </div>
          <button
            onClick={() => addToCart({ id: 1, name: "Pizza Calabresa", price: 45 })}
            className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
          >
            Adicionar +
          </button>
        </div>

        {/* Produto 2 - ID como NUMBER (2) */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="font-bold text-sm text-gray-800">Coca-Cola 2L</h2>
            <p className="text-xs font-black text-gray-500 mt-0.5">R$ 12,00</p>
          </div>
          <button
            onClick={() => addToCart({ id: 2, name: "Coca-Cola 2L", price: 12 })}
            className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
          >
            Adicionar +
          </button>
        </div>
      </div>

      {/* RESUMO DO CARRINHO INTERNO */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
        <h2 className="text-sm font-black text-gray-400 uppercase tracking-wider">
          Seu Pedido Atual
        </h2>

        <div className="space-y-2">
          {cart.length === 0 ? (
            <p className="text-xs text-gray-400 font-medium text-center py-4">O carrinho está vazio. Adicione algum item acima!</p>
          ) : (
            cart.map((item: Product, index: number) => (
              <div
                key={index}
                className="bg-gray-50 p-3 rounded-2xl border border-gray-100 flex justify-between items-center text-xs"
              >
                <div>
                  <p className="font-bold text-gray-800">
                    <span className="text-red-500 font-black mr-1">{item.quantity || 1}x</span>
                    {item.name}
                  </p>
                  <p className="text-[10px] font-bold text-gray-400 mt-0.5">
                    R$ {(item.price * (item.quantity || 1)).toFixed(2).replace(".", ",")}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id || index)}
                  className="bg-gray-200/80 hover:bg-red-50 hover:text-red-600 font-bold px-2.5 py-1.5 rounded-lg transition-all text-[10px] text-gray-500"
                >
                  Remover
                </button>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-gray-100 pt-4 flex justify-between items-center font-black text-slate-800 text-lg">
          <span>Subtotal:</span>
          <span className="text-emerald-600">R$ {total.toFixed(2).replace(".", ",")}</span>
        </div>

        {/* BOTÃO PARA REDIRECIONAR AO CARRINHO */}
        {cart.length > 0 ? (
          <Link 
            href="/carrinho" 
            className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white p-4 rounded-2xl font-black text-xs uppercase tracking-wider text-center block shadow-lg shadow-green-100 transition-all"
          >
            Ir Para o Carrinho e Finalizar ❯
          </Link>
        ) : (
          <button 
            disabled 
            className="w-full bg-gray-200 text-gray-400 p-4 rounded-2xl font-black text-xs uppercase tracking-wider text-center cursor-not-allowed"
          >
            Escolha um item para prosseguir
          </button>
        )}

      </div>

    </main>
  );
}