"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

export default function EntregadorPage() {
  const orders = useCartStore((state) => state.orders);
  const updateOrderStatus = useCartStore((state) => state.updateOrderStatus);
  const [isOnline, setIsOnline] = useState(false);

  // 1. Procura se este motoboy JÁ TEM uma corrida em andamento
  const corridaAtiva = orders.find(
    (order) => order.status === "Aceito pelo Entregador" || order.status === "A Caminho"
  );

  // 2. Filtra o que vai aparecer na tela:
  // Se ele tem uma corrida ativa, mostra SÓ ELA. 
  // Se não tem, mostra TODOS os pedidos que estão dando sopa na pizzaria ("Pronto pra retirada").
  const pedidosVisiveis = corridaAtiva 
    ? [corridaAtiva] 
    : orders.filter((order) => order.status === "Pronto pra retirada");

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      
      {/* Cabeçalho */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Área do Entregador 🛵</h1>
        <Link href="/comerciante" className="text-sm bg-white px-3 py-1.5 rounded-xl shadow text-gray-600 font-semibold">
          Ir p/ Painel Loja 🏪
        </Link>
      </div>

      {/* Botão Online/Offline */}
      <div className="bg-white rounded-3xl p-6 shadow mb-6 text-center">
        <button 
          onClick={() => setIsOnline(!isOnline)}
          className={`w-full p-4 rounded-2xl text-xl font-bold transition-all active:scale-98 text-white ${
            isOnline ? "bg-red-500 hover:bg-red-600" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {isOnline ? "Ficar Offline 🔴" : "Ficar Online 🟢"}
        </button>
      </div>

      {/* Título Dinâmico */}
      <h2 className="text-xl font-bold mb-4 text-gray-700">
        {corridaAtiva ? "🚀 Sua Corrida Atual" : "📋 Corridas Disponíveis na Cidade"}
      </h2>

      {!isOnline ? (
        <div className="bg-white rounded-3xl p-8 shadow text-center text-gray-400 font-medium">
          Fique online para buscar entregas! 💤
        </div>
      ) : pedidosVisiveis.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 shadow text-center text-gray-500 font-medium">
          Nenhuma entrega disponível no momento. Aguardando a pizzaria... 🍕⌛
        </div>
      ) : (
        <div className="space-y-4">
          {pedidosVisiveis.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl p-6 shadow border border-gray-100 space-y-4">
              
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400">ID: #{order.id.toString().slice(-4)}</span>
                <span className={`px-3 py-1 rounded-xl text-xs font-black ${
                  order.status === "Pronto pra retirada" ? "bg-orange-100 text-orange-700" :
                  order.status === "Aceito pelo Entregador" ? "bg-blue-100 text-blue-700" :
                  "bg-purple-100 text-purple-700"
                }`}>
                  {order.status === "Pronto pra retirada" && "DISPONÍVEL NA LOJA"}
                  {order.status === "Aceito pelo Entregador" && "INDO BUSCAR"}
                  {order.status === "A Caminho" && "EM ROTA DE ENTREGA"}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">📍 Destino</h3>
                <p className="font-bold text-gray-800">{order.endereco.rua}, {order.endereco.numero}</p>
                <p className="text-xs text-gray-500">Bairro: {order.endereco.bairro}</p>
              </div>

              {/* Botões do Fluxo */}
              <div className="pt-2">
                {order.status === "Pronto pra retirada" && (
                  <button
                    onClick={() => updateOrderStatus(order.id, "Aceito pelo Entregador")}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow text-sm"
                  >
                    🤝 Aceitar Corrida
                  </button>
                )}

                {order.status === "Aceito pelo Entregador" && (
                  <button
                    onClick={() => updateOrderStatus(order.id, "A Caminho")}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl shadow text-sm"
                  >
                    📦 Coletei! Entregar na Mão do Cliente ➔
                  </button>
                )}

                {order.status === "A Caminho" && (
                  <button
                    onClick={() => {
                      updateOrderStatus(order.id, "Entregue");
                      alert("Entrega realizada! Tela liberada para novas corridas. 💸");
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow text-sm"
                  >
                    ✓ Entrega Efetuada (Finalizar)
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      )}

    </main>
  );
}