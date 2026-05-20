"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PRODUTOS_INICIAIS = [
  { id: 1, nome: "Pizza de Calabresa", preco: 45.0, categoria: "Pizzas", emoji: "🍕", disponivel: true },
  { id: 2, nome: "X-Salada Premium", preco: 22.0, categoria: "Lanches", emoji: "🍔", disponivel: true },
  { id: 3, nome: "Suco de Laranja 500ml", preco: 8.0, categoria: "Bebidas", emoji: "🥤", disponivel: false },
];

// PROGRAMAÇÃO AUTOMÁTICA DA LOJA
const HORARIO_FUNCIONAMENTO = {
  diasAbertos: [3, 4, 5, 6, 0], // Quarta a Domingo
  horaAbertura: 18,
  horaFechamento: 23,
};

export default function PainelComerciante() {
  const [abaAtiva, setAbaAtiva] = useState<"pedidos" | "cardapio">("pedidos");
  const [produtos, setProdutos] = useState(PRODUTOS_INICIAIS);
  
  // Status da loja
  const [lojaAberta, setLojaAberta] = useState(false);
  const [forçadoManualmente, setForçadoManualmente] = useState<boolean | null>(null);

  // ESTADO PARA ALTERNAR O MOTOBOY DO PEDIDO EXEMPLO ("proprio" ou "app")
  const [tipoEntregaExemplo, setTipoEntregaExemplo] = useState<"proprio" | "app">("proprio");

  // Estados do formulário
  const [novoNome, setNovoNome] = useState("");
  const [novoPreco, setNovoPreco] = useState("");
  const [novaCategoria, setNovaCategoria] = useState("Pizzas");
  const [novoEmoji, setNovoEmoji] = useState("🍔");

  // Relógio de Funcionamento Automático
  useEffect(() => {
    if (forçadoManualmente !== null) {
      setLojaAberta(forçadoManualmente);
      return;
    }

    const checarHorario = () => {
      const agora = new Date();
      const diaSemana = agora.getDay();
      const horaAtual = agora.getHours();
      const diaValido = HORARIO_FUNCIONAMENTO.diasAbertos.includes(diaSemana);
      const horaValida = horaAtual >= HORARIO_FUNCIONAMENTO.horaAbertura && horaAtual < HORARIO_FUNCIONAMENTO.horaFechamento;
      setLojaAberta(diaValido && horaValida);
    };

    checarHorario();
    const intervalo = setInterval(checarHorario, 60000);
    return () => clearInterval(intervalo);
  }, [forçadoManualmente]);

  const alternarStatusLoja = () => {
    if (forçadoManualmente === null) {
      setForçadoManualmente(!lojaAberta);
    } else {
      setForçadoManualmente(!forçadoManualmente);
    }
  };

  // Funções do Cardápio
  const alternarDisponibilidade = (id: number) => {
    setProdutos(produtos.map((p) => (p.id === id ? { ...p, disponivel: !p.disponivel } : p)));
  };

  const alterarPreco = (id: number, precoAtual: number) => {
    const novoValorStr = prompt("Digite o novo preço:", precoAtual.toFixed(2));
    if (novoValorStr) {
      const novoValor = parseFloat(novoValorStr.replace(",", "."));
      if (!isNaN(novoValor)) {
        setProdutos(produtos.map((p) => (p.id === id ? { ...p, preco: novoValor } : p)));
      }
    }
  };

  const alterarEmoji = (id: number) => {
    const novoIcone = prompt("Insira o novo Emoji (Ex: 🍕, 🍔, 🥤):");
    if (novoIcone && novoIcone.trim() !== "") {
      setProdutos(produtos.map((p) => (p.id === id ? { ...p, emoji: novoIcone } : p)));
    }
  };

  const adicionarProduto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome || !novoPreco) return alert("Preencha todos os campos!");
    const item = {
      id: Date.now(),
      nome: novoNome,
      preco: parseFloat(novoPreco.replace(",", ".")),
      categoria: novaCategoria,
      emoji: novoEmoji,
      disponivel: true,
    };
    setProdutos([item, ...produtos]);
    setNovoNome("");
    setNovoPreco("");
  };

  return (
    <main className="min-h-screen bg-gray-100 pb-12 text-gray-800">
      
      {/* HEADER DO PAINEL COM BOTÃO INTERATIVO DE STATUS */}
      <header className="bg-slate-900 text-white px-4 py-4 shadow-md sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl transition-all">
              ◀ Sair
            </Link>
            <h1 className="font-black text-base tracking-tight">Painel da Loja 🏪</h1>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <button
              onClick={alternarStatusLoja}
              className={`text-[11px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider transition-all active:scale-95 shadow-sm ${
                lojaAberta ? "bg-emerald-500 text-white animate-pulse" : "bg-red-500 text-white"
              }`}
            >
              {lojaAberta ? "🟢 Loja Aberta" : "🔴 Loja Fechada"}
            </button>
            {forçadoManualmente !== null && (
              <button onClick={() => setForçadoManualmente(null)} className="text-[9px] text-slate-400 underline hover:text-white">
                Voltar ao automático
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 mt-6 space-y-6">
        
        {/* INDICADOR VISUAL DO MODO ATUAL */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200/60 text-center text-xs font-bold text-gray-500">
          {forçadoManualmente === null ? (
            <span>⏰ Modo: <span className="text-blue-600">Automático</span> (Abre Qua a Dom, das 18h às 23h)</span>
          ) : (
            <span>⚠️ Modo: <span className="text-amber-600">Manual (Forçado)</span></span>
          )}
        </div>
        
        {/* SELETOR DE ABAS */}
        <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200/60 flex gap-2">
          <button
            onClick={() => setAbaAtiva("pedidos")}
            className={`flex-1 py-3 text-xs font-black uppercase rounded-xl transition-all ${
              abaAtiva === "pedidos" ? "bg-slate-900 text-white shadow-md" : "text-gray-500 hover:text-gray-800 bg-transparent"
            }`}
          >
            📋 Pedidos Recentes
          </button>
          <button
            onClick={() => setAbaAtiva("cardapio")}
            className={`flex-1 py-3 text-xs font-black uppercase rounded-xl transition-all ${
              abaAtiva === "cardapio" ? "bg-slate-900 text-white shadow-md" : "text-gray-500 hover:text-gray-800 bg-transparent"
            }`}
          >
            🍔 Gerenciar Cardápio
          </button>
        </div>

        {/* ================= ABA 1: PEDIDOS PERFEITOS ================= */}
        {abaAtiva === "pedidos" && (
          <div className="space-y-4">
            <h2 className="text-sm font-black text-gray-400 uppercase tracking-wider pl-1">Fila de Preparo</h2>
            
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-200/60 space-y-4">
              <div className="flex justify-between items-start border-b border-gray-100 pb-3">
                <div>
                  <span className="text-xs font-black text-red-500 uppercase tracking-wide">Pedido #4092</span>
                  <p className="text-xs text-gray-400 font-bold mt-0.5">Cliente: Ivanildo • Centro</p>
                </div>
                <span className="bg-amber-50 text-amber-600 font-black text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  Em Preparo ⏱️
                </span>
              </div>

              {/* SELETOR INTERATIVO DE LOGÍSTICA DE ENTREGA */}
              <div className="bg-gray-50 p-2 rounded-2xl border border-gray-200/40 space-y-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider pl-1 block">
                  Logística de Entrega para este pedido:
                </label>
                
                <div className="grid grid-cols-2 gap-2">
                  {/* Opção 1: Motoboy Próprio */}
                  <button 
                    type="button"
                    onClick={() => setTipoEntregaExemplo("proprio")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                      tipoEntregaExemplo === "proprio"
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-white text-gray-400 hover:text-gray-700 border border-gray-200"
                    }`}
                  >
                    🏪 Nosso Motoboy
                  </button>

                  {/* Opção 2: Motoboy do App */}
                  <button 
                    type="button"
                    onClick={() => setTipoEntregaExemplo("app")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                      tipoEntregaExemplo === "app"
                        ? "bg-red-600 text-white shadow-sm shadow-red-100 animate-pulse"
                        : "bg-white text-gray-400 hover:text-red-500 border border-gray-200"
                    }`}
                  >
                    ⚡ Motoboy do App
                  </button>
                </div>
              </div>

              <div className="text-xs font-bold text-gray-600 space-y-1 pt-1">
                <p>1x Pizza de Calabresa <span className="text-gray-400">(Sem cebola)</span></p>
                <p>1x Coca-Cola 2L</p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                <span className="font-black text-base text-gray-900">R$ 57,90</span>
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all active:scale-95">
                  Pronto para Entrega 🛵
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ================= ABA 2: GERENCIAMENTO DE CARDÁPIO ================= */}
        {abaAtiva === "cardapio" && (
          <div className="space-y-6">
            {/* FORMULÁRIO */}
            <form onSubmit={adicionarProduto} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-200/60 space-y-4">
              <h3 className="text-sm font-black text-gray-800 uppercase tracking-wide border-b border-gray-50 pb-2">
                ＋ Adicionar Novo Item ao Cardápio
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400">Nome do Produto</label>
                  <input
                    type="text"
                    placeholder="Ex: X-Burguer Nervoso"
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-400 font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400">Preço (R$)</label>
                  <input
                    type="text"
                    placeholder="Ex: 24.90"
                    value={novoPreco}
                    onChange={(e) => setNovoPreco(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-slate-400 font-black text-slate-800"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400">Categoria</label>
                  <select
                    value={novaCategoria}
                    onChange={(e) => setNovaCategoria(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none font-bold text-gray-700"
                  >
                    <option value="Pizzas">Pizzas 🍕</option>
                    <option value="Lanches">Lanches 🍔</option>
                    <option value="Bebidas">Bebidas 🥤</option>
                    <option value="Doces">Doces 🍰</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400">Foto (Emoji)</label>
                  <select
                    value={novoEmoji}
                    onChange={(e) => setNovoEmoji(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none font-bold"
                  >
                    <option value="🍔">🍔 Hambúrguer</option>
                    <option value="🍕">🍕 Pizza</option>
                    <option value="🥤">🥤 Bebida</option>
                    <option value="🍰">🍰 Doce/Bolo</option>
                    <option value="🥟">🥟 Pastel</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase py-3 rounded-xl transition-all tracking-wider">
                Cadastrar no Cardápio
              </button>
            </form>

            {/* LISTAGEM DOS PRODUTOS */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider pl-1">Itens no Cardápio Atual</h3>
              <div className="space-y-3">
                {produtos.map((p) => (
                  <div key={p.id} className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-200/60 flex items-center justify-between gap-4 transition-all ${!p.disponivel && "bg-gray-50 border-dashed"}`}>
                    <div className="flex items-center gap-3 min-w-0">
                      <button onClick={() => alterarEmoji(p.id)} className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-xl shrink-0 hover:bg-gray-100 transition-all active:scale-90">
                        {p.emoji}
                      </button>
                      <div className="min-w-0">
                        <h4 className={`font-black text-sm text-gray-900 truncate ${!p.disponivel && "line-through text-gray-400"}`}>{p.nome}</h4>
                        <button onClick={() => alterarPreco(p.id, p.preco)} className="text-xs font-black text-emerald-600 mt-0.5 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-md transition-all block w-fit">
                          R$ {p.preco.toFixed(2)} ✏️
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => alternarDisponibilidade(p.id)} className={`text-[10px] font-black uppercase px-3 py-2 rounded-xl transition-all border ${p.disponivel ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-red-50 text-red-500 border-red-200"}`}>
                        {p.disponivel ? "🟢 Disponível" : "🔴 Acabou"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}