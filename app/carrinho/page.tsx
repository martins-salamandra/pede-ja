"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";

export default function CarrinhoPage() {
  const { cart, removeFromCart, finalizarPedido } = useCartStore();
  const [formaPagamento, setFormaPagamento] = useState("Pix");
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  
  // 💡 Os estados que tinham sumido e causaram o erro do TypeScript:
  const [precisaTroco, setPrecisaTroco] = useState<string | null>(null);
  const [valorTrocoPara, setValorTrocoPara] = useState("");

  const TAXA_ENTREGA = 5.0;
  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const totalGeral = subtotal + TAXA_ENTREGA;

  const handleFinalizar = () => {
    if (cart.length === 0) return;

    // Passa a forma de pagamento e o valor do troco (se o cliente escolheu "sim") para a store
    finalizarPedido(formaPagamento, precisaTroco === "sim" ? valorTrocoPara : undefined);
    
    setPedidoEnviado(true);
    // Limpa os estados locais de troco para o próximo pedido
    setPrecisaTroco(null);
    setValorTrocoPara("");
  };

  if (pedidoEnviado) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 max-w-md w-full space-y-6">
          <span className="text-6xl animate-bounce inline-block">🎉</span>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-gray-800">Pedido enviado!</h2>
            <p className="text-sm text-gray-500 font-medium">
              A loja já recebeu seu pedido no painel e logo vai começar o preparo.
            </p>
          </div>
          <Link
            href="/"
            onClick={() => setPedidoEnviado(false)}
            className="block w-full bg-red-500 hover:bg-red-600 text-white font-black py-4 rounded-2xl transition-all text-center"
          >
            Voltar para a Vitrine
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-32">
      <header className="sticky top-0 bg-white border-b border-gray-100 px-4 py-4 shadow-sm z-10">
        <div className="max-w-xl mx-auto flex items-center gap-3">
          <Link href="/" className="text-gray-600 font-black text-lg p-1">
            ❮
          </Link>
          <h1 className="text-base font-black text-gray-800 uppercase tracking-wide">Meu Carrinho</h1>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-4 mt-6 space-y-6">
        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-gray-100 text-center shadow-sm space-y-4">
            <span className="text-5xl block">🛒</span>
            <h3 className="font-bold text-gray-800">Seu carrinho está vazio</h3>
            <Link href="/" className="inline-block bg-red-500 text-white font-black text-xs px-6 py-3 rounded-xl">
              Ver Opções
            </Link>
          </div>
        ) : (
          <>
            {/* ITENS DO CARRINHO */}
            <section className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-wider">Itens Escolhidos</h2>
              <div className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-3">
                    <div>
                      <h4 className="font-bold text-sm text-gray-800">
                        <span className="text-red-500 font-black mr-1">{item.quantity}x</span> {item.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-black text-sm text-gray-700">
                        R$ {(item.price * (item.quantity || 1)).toFixed(2).replace(".", ",")}
                      </span>
                      <button onClick={() => removeFromCart(item.id)} className="text-xs">❌</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* FORMA DE PAGAMENTO */}
            <section className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm space-y-4">
              <div className="space-y-1">
                <h2 className="text-xs font-black text-gray-400 uppercase tracking-wider">Forma de Pagamento</h2>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                {["Pix", "Dinheiro", "Cartão"].map((metodo) => (
                  <button
                    key={metodo}
                    onClick={() => {
                      setFormaPagamento(metodo);
                      if (metodo !== "Dinheiro") {
                        setPrecisaTroco(null);
                        setValorTrocoPara("");
                      }
                    }}
                    className={`p-3 rounded-2xl border font-bold text-xs text-center transition-all ${
                      formaPagamento === metodo ? "border-red-500 bg-red-50 text-red-600 shadow-sm" : "border-gray-100 bg-gray-50 text-gray-500"
                    }`}
                  >
                    {metodo === "Pix" && "📱 "}
                    {metodo === "Dinheiro" && "💵 "}
                    {metodo === "Cartão" && "💳 "}
                    {metodo}
                  </button>
                ))}
              </div>

              {/* OPÇÕES EXTRAS EXCLUSIVAS PARA PAGAMENTO EM DINHEIRO */}
              {formaPagamento === "Dinheiro" && (
                <div className="pt-3 border-t border-gray-100 space-y-3 animate-fadeIn">
                  <p className="text-xs font-bold text-gray-600">Precisa de troco?</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setPrecisaTroco("nao");
                        setValorTrocoPara("");
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                        precisaTroco === "nao"
                          ? "bg-gray-800 text-white border-gray-800"
                          : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      Não, levar dinheiro trocado 👍
                    </button>
                    <button
                      onClick={() => setPrecisaTroco("sim")}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                        precisaTroco === "sim"
                          ? "bg-red-500 text-white border-red-500"
                          : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      Sim, preciso de troco 💵
                    </button>
                  </div>

                  {/* INPUT CASO PRECISE DE TROCO */}
                  {precisaTroco === "sim" && (
                    <div className="space-y-1.5 pt-2 animate-fadeIn">
                      <label className="text-[11px] font-black text-gray-400 uppercase tracking-wide block">
                        Troco para quanto? (Ex: 50, 100)
                      </label>
                      <div className="relative rounded-2xl shadow-sm">
                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 font-bold text-xs">
                          R$
                        </span>
                        <input
                          type="number"
                          value={valorTrocoPara}
                          onChange={(e) => setValorTrocoPara(e.target.value)}
                          placeholder="0,00"
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-bold text-gray-800 focus:outline-none focus:border-red-400 focus:bg-white transition-all"
                        />
                      </div>
                      {Number(valorTrocoPara) > 0 && Number(valorTrocoPara) <= totalGeral && (
                        <p className="text-[11px] font-bold text-red-500">
                          ⚠️ O valor deve ser maior que o total do pedido (R$ {totalGeral.toFixed(2).replace(".", ",")}).
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* RESUMO DOS VALORES */}
            <section className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm space-y-2">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2).replace(".", ",")}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Taxa de entrega</span>
                <span>R$ {TAXA_ENTREGA.toFixed(2).replace(".", ",")}</span>
              </div>
              <div className="border-t border-gray-100 my-2 pt-2 flex justify-between text-base font-black text-gray-800">
                <span>Total</span>
                <span className="text-red-500">R$ {totalGeral.toFixed(2).replace(".", ",")}</span>
              </div>
            </section>
          </>
        )}
      </div>

      {/* BOTÃO FIXO DE FINALIZAÇÃO */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 z-10">
          <div className="max-w-xl mx-auto">
            <button
              onClick={handleFinalizar}
              // Desabilita o botão se escolheu troco mas não digitou o valor ou digitou valor menor que o total
              disabled={formaPagamento === "Dinheiro" && precisaTroco === "sim" && (!valorTrocoPara || Number(valorTrocoPara) <= totalGeral)}
              className={`w-full text-white font-black py-4 rounded-2xl flex justify-between items-center px-6 transition-all ${
                formaPagamento === "Dinheiro" && precisaTroco === "sim" && (!valorTrocoPara || Number(valorTrocoPara) <= totalGeral)
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600 active:scale-95"
              }`}
            >
              <span>
                Finalizar Pedido ({formaPagamento}
                {formaPagamento === "Dinheiro" && precisaTroco === "sim" && valorTrocoPara ? ` - Troco p/ R$ ${valorTrocoPara}` : ""})
              </span>
              <span>R$ {totalGeral.toFixed(2).replace(".", ",")} ➔</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}