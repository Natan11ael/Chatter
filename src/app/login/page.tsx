"use client"

import { useState } from "react"
import Header from "../page_header"
import Footer from "../page_footer"

export default function Page() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <>
      <Header />

      <main className="flex-1 flex items-center justify-center pt-32 pb-8 w-full bg-[var(--base-color)] text-[var(--text-color)]">
        <div
          className="
            w-full max-w-md p-8 my-8 rounded-xl
            bg-gradient-to-br 
            from-[hsl(from_var(--base-color)_h_s_calc(l_+_3))]
            to-[hsl(from_var(--base-color)_h_s_calc(l_-_2))]
            shadow-lg shadow-black/20
            transition-all duration-300
          "
        >
          <h2 className="text-3xl font-bold mb-6 text-center tracking-tight">
            {isLogin ? "Entrar" : "Criar Conta"}
          </h2>

          <form className="flex flex-col gap-4">
            {/* Nome */}
            {!isLogin && (
              <input
                type="text"
                placeholder="Nome completo"
                className="input"
                required
              />
            )}

            <input type="email" placeholder="Email" className="input" required />
            <input type="password" placeholder="Senha" className="input" required />

            {/* Confirmar senha */}
            {!isLogin && (
              <input
                type="text"
                placeholder="Nome completo"
                className="input"
                required
              />
            )}

            <button
              type="submit"
              className="
                mt-4 py-2 rounded-lg font-bold
                bg-gradient-to-r from-[hsl(from_var(--accent-color)_h_s_calc(l_-_2))] to-indigo-600
                hover:from-[hsl(from_var(--accent-color)_h_s_calc(l_+_6))] hover:to-indigo-500
                active:scale-95
                transition-all duration-200
              "
            >
              {isLogin ? "Login" : "Cadastrar"}
            </button>
          </form>

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="
              w-full mt-6 text-sm underline
              opacity-70 hover:opacity-100
              transition-opacity
            "
          >
            {isLogin
              ? "Não tem uma conta? Registre-se"
              : "Já possui conta? Faça Login"}
          </button>
        </div>
      </main>

      <Footer />
    </>
  )
}
