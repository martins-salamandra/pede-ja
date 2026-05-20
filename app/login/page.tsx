"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  
  // Estados para capturar o que o usuário digita
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  
  // Estado para saber quem está logando (padrão começa como 'cliente')
  const [role, setRole] = useState<"cliente" | "entregador" | "comerciante">("cliente");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault(); // Evita que a página recarregue

    if (!telefone || !senha) {
      alert("Por favor, preencha o telefone e a senha! 🔐");
      return;
    }

    // Aqui o app decide para onde vai baseado no que foi selecionado
    alert(`Logado com sucesso como ${role}! 🚀`);
    router.push(`/${role}`);
  }

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      
      {/* Título do App */}
      <h1 className="text-4xl font-black mb-8 tracking-tight text-center">
        Juquiá Delivery 🚀
      </h1>

      <div className="w-full max-w-sm bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
        
        {/* Formulário */}
        <form onSubmit={handleLogin} className="space-y-4">
          
          {/* Seletor de Tipo de Conta super moderno */}
          <div className="bg-gray-100 p-1 rounded-2xl flex justify-between gap-1 mb-2">
            <button
              type="button"
              onClick={() => setRole("cliente")}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                role === "cliente" ? "bg-white text-black shadow-sm" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Cliente
            </button>
            <button
              type="button"
              onClick={() => setRole("comerciante")}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                role === "comerciante" ? "bg-white text-black shadow-sm" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Painel Loja
            </button>
            <button
              type="button"
              onClick={() => setRole("entregador")}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                role === "entregador" ? "bg-white text-black shadow-sm" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Entregador
            </button>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Telefone</label>
            <input
              type="tel"
              placeholder="(13) 99999-9999"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-black text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 p-4 rounded-xl focus:outline-black text-sm"
            />
          </div>

          {/* Botão Único de Envio */}
          <button
            type="submit"
            className="w-full bg-black text-white p-4 rounded-2xl font-bold tracking-wide shadow-lg active:scale-98 transition-transform pt-4"
          >
            Entrar no Sistema
          </button>
          
        </form>

      </div>
      
    </main>
  );
}