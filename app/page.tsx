"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";

// 1. CATEGORIAS COMPLETAS
const CATEGORIAS = [
  { id: 1, nome: "Pizzas", emoji: "🍕" },
  { id: 2, nome: "Lanches", emoji: "🍔" },
  { id: 3, nome: "Japonesa", emoji: "🍣" },
  { id: 4, nome: "Bebidas", emoji: "🥤" },
  { id: 5, nome: "Doces", emoji: "🍰" },
  { id: 6, nome: "Pastel", emoji: "🥟" },
];

// 2. LOJAS COM CONTROLE DE STATUS ONLINE/OFFLINE
const RESTAURANTES = [
  { id: "pizzaria-vale", nome: "Pizzaria Vale do Ribeira", nota: "4.9", tempo: "30-45 min", img: "🍕", online: true },
  { id: "juquia-burger", nome: "Juquiá Burger & Cia", nota: "4.8", tempo: "20-35 min", img: "🍔", online: true },
  { id: "thereza-doces", nome: "Doceria da Thereza", nota: "5.0", tempo: "15-25 min", img: "🍰", online: false }, // exemplo fechado
  { id: "pastelaria-centro", nome: "Pastelaria Central", nota: "4.7", tempo: "25-40 min", img: "🥟", online: true },
];

const PROMOCOES = [
  { id: 1, titulo: "Combo Casal", desc: "1 Pizza Grande + Coca 2L", de: "R$ 61,00", por: "R$ 49,90", loja: "Pizzaria Vale", cor: "from-red-500 to-orange-500" },
  { id: 2, titulo: "Quarta do Burgão", desc: "2 X-Salada + Batata Frita", de: "R$ 45,00", por: "R$ 34,90", loja: "Juquiá Burger", cor: "from-orange-500 to-yellow-500" },
];

export default function Home() {
  const { cart } = useCartStore();
  const [endereco, setEndereco] = useState("Centro, Juquiá");

  // Calcula o total de itens no carrinho global para o badge do topo
  const quantidadeItens = cart.reduce((acc: number, item: any) => acc + (item.quantity || 1), 0);

  const alterarBairro = () => {
    const novoBairro = prompt("Digite o bairro para entrega em Juquiá:");
    if (novoBairro) {
      setEndereco(`${novoBairro}, Juquiá`);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-12">
      
      {/* HEADER SUPER CLEAN */}
      <header className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4 shadow-sm z-10">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          
          {/* Localização Funcional */}
          <button onClick={alterarBairro} className="text-left active:scale-95 transition-all focus:outline-none">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Entregar em</span>
            <h1 className="text-sm font-black text-gray-800 flex items-center gap-1">
              📍 <span className="underline decoration-red-500 decoration-2">{endereco}</span> <span className="text-[10px] text-red-500">▼</span>
            </h1>
          </button>

          {/* Nome do App */}
          <div className="font-black text-sm tracking-tighter text-gray-900 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
            Pede Já ⚡
          </div>

          {/* Carrinho Inteligente no Topo */}
          <Link href="/carrinho" className="bg-slate-900 text-white px-3 py-2 rounded-2xl font-bold text-xs hover:bg-slate-800 active:scale-95 transition-all flex items-center gap-1.5 relative shadow-sm">
            🛒
            {quantidadeItens > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white animate-bounce">
                {quantidadeItens}
              </span>
            )}
          </Link>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-4 mt-6 space-y-8">
        
        {/* 1. SEÇÃO DE CATEGORIAS */}
        <section className="space-y-3">
          <h2 className="text-base font-black text-gray-800 uppercase tracking-wide">O que vai pedir hoje?</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 pt-1 scrollbar-none -mx-4 px-4 snap-x snap-mandatory">
            {CATEGORIAS.map((cat) => (
              <button 
                key={cat.id} 
                className="bg-white hover:scale-105 active:scale-95 border border-gray-100 rounded-2xl p-4 flex flex-col items-center justify-center shadow-sm transition-all text-center shrink-0 w-24 snap-start"
              >
                <span className="text-2xl mb-1">{cat.emoji}</span>
                <span className="text-xs font-bold text-gray-700 truncate w-full">{cat.nome}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 2. SEÇÃO DE RESTAURANTES (COM LÓGICA ONLINE/FECHADO) */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-black text-gray-800 uppercase tracking-wide">Restaurantes na Região</h2>
            <span className="text-xs text-red-500 font-bold cursor-pointer">Ver todos</span>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-3 pt-1 scrollbar-none snap-x snap-mandatory -mx-4 px-4">
            {RESTAURANTES.map((loja) => (
              <Link 
                href={loja.online ? `/store/${loja.id}` : "#"} 
                key={loja.id} 
                className={`snap-start shrink-0 w-44 transition-all ${
                  loja.online ? "opacity-100 hover:scale-[1.02]" : "opacity-60 cursor-not-allowed"
                }`}
              >
                <div className="bg-white border border-gray-100 rounded-3xl p-4 shadow-sm hover:shadow-md transition-all space-y-2 text-center relative overflow-hidden">
                  
                  {/* Badge absoluto do Status Online/Offline */}
                  <span className={`absolute top-2 right-3 text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${
                    loja.online ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
                  }`}>
                    {loja.online ? "🟢 Online" : "🔴 Fechado"}
                  </span>

                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl mx-auto shadow-inner mt-2">
                    {loja.img}
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm truncate">{loja.nome}</h3>
                    <div className="flex items-center justify-center gap-1 text-xs font-medium text-gray-500 mt-1">
                      <span className="text-yellow-500">⭐ {loja.nota}</span>
                      <span>•</span>
                      <span>{loja.online ? loja.tempo : "Breve"}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. SEÇÃO DE OFERTAS E PROMOÇÕES */}
        <section className="space-y-3">
          <h2 className="text-base font-black text-gray-800 uppercase tracking-wide">Ofertas Imperdíveis 🔥</h2>
          <div className="space-y-4">
            {PROMOCOES.map((promo) => (
              <div 
                key={promo.id} 
                className={`bg-gradient-to-r ${promo.cor} rounded-3xl p-5 text-white shadow-lg shadow-gray-200 flex justify-between items-center gap-4`}
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {promo.loja}
                  </span>
                  <h3 className="font-black text-lg">{promo.titulo}</h3>
                  <p className="text-xs opacity-90 font-medium">{promo.desc}</p>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-xs line-through opacity-60 font-bold">{promo.de}</span>
                    <span className="text-lg font-black bg-white text-gray-900 px-3 py-0.5 rounded-xl text-sm">
                      {promo.por}
                    </span>
                  </div>
                </div>
                <button className="bg-white/20 hover:bg-white/30 text-white font-black text-xs px-4 py-3 rounded-2xl transition-all active:scale-95 whitespace-nowrap h-fit">
                  Quero! 🤤
                </button>
              </div>
            ))}
          </div>
        </section>

      </div>

    </main>
  );
}