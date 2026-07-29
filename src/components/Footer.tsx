import React from 'react';
import { Palette, Shield, Sparkles, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/80 backdrop-blur-2xl text-slate-400 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 via-emerald-500 to-blue-600 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Palette className="w-4 h-4 text-amber-400" />
              </div>
            </div>
            <span className="text-lg font-black text-white tracking-tight">Quadrex</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            A principal comunidade e marketplace glassmorphism para colecionadores de obras de arte, quadros a óleo e gravuras do Brasil.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Plataforma</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#marketplace" className="hover:text-amber-300 transition-colors">Marketplace de Obras</a></li>
            <li><a href="#como-funciona" className="hover:text-amber-300 transition-colors">Como Funciona a Troca</a></li>
            <li><a href="#certificados" className="hover:text-amber-300 transition-colors">Certificados de Autenticidade</a></li>
            <li><a href="#curadoria" className="hover:text-amber-300 transition-colors">Curadoria & Avaliação</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Institucional</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#sobre" className="hover:text-amber-300 transition-colors">Sobre o Quadrex</a></li>
            <li><a href="#termos" className="hover:text-amber-300 transition-colors">Termos de Uso & Garantia</a></li>
            <li><a href="#privacidade" className="hover:text-amber-300 transition-colors">Política de Privacidade</a></li>
            <li><a href="#contato" className="hover:text-amber-300 transition-colors">Suporte ao Colecionador</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Segurança e Vidro</h4>
          <div className="glass-panel-light p-3 rounded-xl border border-white/10 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Shield className="w-4 h-4" />
              Garantia de Autenticidade
            </div>
            <p className="text-[11px] text-slate-300">
              Todas as transações e propostas possuem mediação da curadoria Quadrex.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© 2026 Quadrex Marketplace de Obras de Arte Ltda. Todos os direitos reservados.</p>
        <p className="flex items-center gap-1">
          Feito com <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> & Glassmorphism Design
        </p>
      </div>
    </footer>
  );
};
