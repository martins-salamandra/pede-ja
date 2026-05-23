"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import ClientOnly from "@/components/ClientOnly";
import Link from "next/link";

export default function EntregadorPage() {
  const [isOnline, setIsOnline] = useState(false);
  
  // O ClientOnly garante que o useCartStore só será lido quando o navegador estiver pronto
  const pedidos = useCartStore((state) => state.pedidosLoja);
  const atualizarStatus = useCartStore((state) => state.atualizarStatusPedido);

  // Seus filtros aqui agora funcionam sem erros, porque o ClientOnly trancou a renderização
  const corridaAtiva = pedidos.find(
    (p) => p.status === "Aceito pelo Entregador" || p.status === "A Caminho"
  );

  const pedidosVisiveis = corridaAtiva 
    ? [corridaAtiva] 
    : pedidos.filter((p) => p.status === "Pronto pra retirada");

  return (
    <ClientOnly>
      <main className="min-h-screen bg-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Área do Entregador 🛵</h1>
          <Link href="/comerciante" className="text-sm bg-white px-3 py-1.5 rounded-xl shadow text-gray-600 font-semibold">
            Ir p/ Painel Loja 🏪
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow mb-6 text-center">
          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={`w-full p-4 rounded-2xl text-xl font-bold ${isOnline ? "bg-red-500" : "bg-green-600"} text-white`}
          >
            {isOnline ? "Ficar Offline 🔴" : "Ficar Online 🟢"}
          </button>
        </div>

        {!isOnline ? (
          <div className="bg-white rounded-3xl p-8 shadow text-center text-gray-400">Fique online para ver pedidos! 💤</div>
        ) : pedidosVisiveis.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 shadow text-center text-gray-500">Nenhuma entrega disponível no momento. 🍕⌛</div>
        ) : (
          <div className="space-y-4">
            {pedidosVisiveis.map((p) => (
              <div key={p.id} className="bg-white rounded-3xl p-6 shadow space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-gray-400">ID: {p.id}</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-xl text-xs font-black">{p.status}</span>
                </div>
                <p className="font-bold text-gray-800">Total: R$ {p.total.toFixed(2)}</p>
                
                <div className="pt-2">
                  {p.status === "Pronto pra retirada" && (
                    <button onClick={() => atualizarStatus(p.id, "Aceito pelo Entregador")} className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl text-sm">
                      🤝 Aceitar Corrida
                    </button>
                  )}
                  {p.status === "Aceito pelo Entregador" && (
                    <button onClick={() => atualizarStatus(p.id, "A Caminho")} className="w-full bg-purple-600 text-white font-bold py-3 rounded-xl text-sm">
                      📦 Coletei!
                    </button>
                  )}
                  {p.status === "A Caminho" && (
                    <button onClick={() => atualizarStatus(p.id, "Entregue")} className="w-full bg-green-600 text-white font-bold py-3 rounded-xl text-sm">
                      ✓ Finalizar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </ClientOnly>
  );
}