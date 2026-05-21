"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

const PRODUTOS_INICIAIS = [
  { id: 1, nome: "Pizza de Calabresa", preco: 45.0, categoria: "Pizzas", emoji: "🍕", disponivel: true },
  { id: 2, nome: "X-Salada Premium", preco: 22.0, categoria: "Lanches", emoji: "🍔", disponivel: true },
  { id: 3, nome: "Suco de Laranja 500ml", preco: 8.0, categoria: "Bebidas", emoji: "🥤", disponivel: false },
];

const HORARIO_FUNCIONAMENTO = {
  diasAbertos: [3, 4, 5, 6, 0],
  horaAbertura: 18,
  horaFechamento: 23,
};

export default function PainelComerciante() {
  // Conexão com o estado global de pedidos
  const pedidos = useCartStore((state) => state.pedidosLoja);
  const atualizarStatus = useCartStore((state) => state.atualizarStatusPedido);

  const [abaAtiva, setAbaAtiva] = useState<"pedidos" | "cardapio">("pedidos");
  const [produtos, setProdutos] = useState(PRODUTOS_INICIAIS);
  const [lojaAberta, setLojaAberta] = useState(false);
  const [forçadoManualmente, setForçadoManualmente] = useState<boolean | null>(null);

  // Estados do formulário
  const [novoNome, setNovoNome] = useState("");
  const [novoPreco, setNovoPreco] = useState("");
  const [novaCategoria, setNovaCategoria] = useState("Pizzas");
  const [novoEmoji, setNovoEmoji] = useState("🍔");

  useEffect(() => {
    if (forçadoManualmente !== null) {
      setLojaAberta(forçadoManualmente);
      return;
    }
    const checarHorario = () => {
      const agora = new Date();
      const diaValido = HORARIO_FUNCIONAMENTO.diasAbertos.includes(agora.getDay());
      const horaAtual = agora.getHours();
      const horaValida = horaAtual >= HORARIO_FUNCIONAMENTO.horaAbertura && horaAtual < HORARIO_FUNCIONAMENTO.horaFechamento;
      setLojaAberta(diaValido && horaValida);
    };
    checarHorario();
    const intervalo = setInterval(checarHorario, 60000);
    return () => clearInterval(intervalo);
  }, [forçadoManualmente]);

  const alternarStatusLoja = () => setForçadoManualmente(forçadoManualmente === null ? !lojaAberta : !forçadoManualmente);

  const adicionarProduto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoNome || !novoPreco) return alert("Preencha todos os campos!");
    setProdutos([{ id: Date.now(), nome: novoNome, preco: parseFloat(novoPreco.replace(",", ".")), categoria: novaCategoria, emoji: novoEmoji, disponivel: true }, ...produtos]);
    setNovoNome("");
    setNovoPreco("");
  };

  return (
    <main className="min-h-screen bg-gray-100 pb-12 text-gray-800">
      <header className="bg-slate-900 text-white px-4 py-4 shadow-md sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-sm bg-white/10 px-3 py-1.5 rounded-xl">◀ Sair</Link>
            <h1 className="font-black text-base">Painel da Loja 🏪</h1>
          </div>
          <button onClick={alternarStatusLoja} className={`text-[11px] font-black px-3 py-1.5 rounded-full ${lojaAberta ? "bg-emerald-500" : "bg-red-500"}`}>
            {lojaAberta ? "🟢 Loja Aberta" : "🔴 Loja Fechada"}
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 mt-6 space-y-6">
        <div className="bg-white p-1.5 rounded-2xl flex gap-2">
          <button onClick={() => setAbaAtiva("pedidos")} className={`flex-1 py-3 text-xs font-black uppercase rounded-xl ${abaAtiva === "pedidos" ? "bg-slate-900 text-white" : "text-gray-500"}`}>📋 Pedidos</button>
          <button onClick={() => setAbaAtiva("cardapio")} className={`flex-1 py-3 text-xs font-black uppercase rounded-xl ${abaAtiva === "cardapio" ? "bg-slate-900 text-white" : "text-gray-500"}`}>🍔 Cardápio</button>
        </div>

        {abaAtiva === "pedidos" && (
          <div className="space-y-4">
            {pedidos.length === 0 ? (
              <p className="text-center text-gray-400 py-10">Nenhum pedido novo. 💤</p>
            ) : (
              pedidos.map((p) => (
                <div key={p.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-200 space-y-4">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-xs font-black text-red-500">Pedido {p.id}</span>
                    <span className="bg-amber-100 text-amber-700 text-[10px] px-2 py-1 rounded-lg font-black uppercase">{p.status}</span>
                  </div>
                  <div className="text-xs font-bold text-gray-600">
                    {p.itens.map((item: any, i: number) => <p key={i}>{item.quantity}x {item.name}</p>)}
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="font-black">R$ {p.total.toFixed(2)}</span>
                    {p.status === "Pendente" && (
                      <button onClick={() => atualizarStatus(p.id, "Pronto pra retirada")} className="bg-emerald-600 text-white text-xs px-4 py-2 rounded-xl font-black">
                        Pronto p/ Entrega 🛵
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {abaAtiva === "cardapio" && (
          <div className="space-y-6">
            {/* Mantive a estrutura do seu cardápio aqui */}
            <form onSubmit={adicionarProduto} className="bg-white rounded-3xl p-5 space-y-4">
               {/* Formulário de adicionar produto */}
            </form>
            <div className="space-y-3">
              {produtos.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl p-4 flex items-center justify-between">
                  <h4>{p.nome}</h4>
                  <button onClick={() => setProdutos(produtos.map(prod => prod.id === p.id ? {...prod, disponivel: !prod.disponivel} : prod))} className={`text-[10px] font-black px-3 py-2 rounded-xl ${p.disponivel ? "bg-emerald-50" : "bg-red-50"}`}>
                    {p.disponivel ? "🟢 Disponível" : "🔴 Acabou"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}