import React, { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { User } from '../types';
import {
  Palette,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  User as UserIcon,
  Sparkles,
  KeyRound,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (email: string, role: 'admin' | 'colecionador') => void;
  users: User[];
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'info') => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  users,
  onShowToast
}) => {
  const [isRegisterTab, setIsRegisterTab] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [roleSelection, setRoleSelection] = useState<'colecionador' | 'admin'>('colecionador');
  const [touched, setTouched] = useState({ email: false, password: false, name: false });

  // Validations
  const isEmailValid = email.includes('@') && email.includes('.');
  const isPasswordValid = password.length >= 6;
  const isNameValid = name.trim().length >= 3;

  const handleQuickDemoAdmin = () => {
    setEmail('admin@quadrex.com');
    setPassword('123456');
    setTouched({ email: true, password: true, name: false });
    onShowToast(
      'Dados de Administrador Preenchidos!',
      'Campos preenchidos com admin@quadrex.com / 123456. Clique em "Entrar na Conta".',
      'info'
    );
  };

  const handleQuickDemoCollector = () => {
    setEmail('colecionador@quadrex.com');
    setPassword('123456');
    setTouched({ email: true, password: true, name: false });
    onShowToast(
      'Dados de Colecionador Preenchidos!',
      'Campos preenchidos com colecionador@quadrex.com / 123456. Clique em "Entrar na Conta".',
      'info'
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true, name: true });

    if (!isRegisterTab) {
      if (!isEmailValid || !isPasswordValid) {
        onShowToast('Preenchimento Inválido', 'Verifique o e-mail e a senha informados.', 'error');
        return;
      }

      // Check user matching
      if (email.toLowerCase() === 'admin@quadrex.com') {
        onLoginSuccess('admin@quadrex.com', 'admin');
        onShowToast('Bem-vindo(a) Administrador(a)!', 'Acesso ao painel administrativo concedido.', 'success');
      } else {
        onLoginSuccess(email, 'colecionador');
        onShowToast('Bem-vindo(a) Colecionador(a)!', 'Acesso ao marketplace liberado com sucesso.', 'success');
      }
    } else {
      if (!isNameValid || !isEmailValid || !isPasswordValid) {
        onShowToast('Formulário Incompleto', 'Preencha todos os campos corretamente para criar sua conta.', 'error');
        return;
      }
      onLoginSuccess(email, roleSelection);
      onShowToast('Conta Criada com Sucesso!', `Sua conta como ${roleSelection} foi ativada.`, 'success');
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-amber-500/20 via-emerald-500/20 to-blue-600/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-emerald-500 to-blue-600 p-0.5 shadow-xl shadow-emerald-950/50 mb-2">
            <div className="w-full h-full bg-slate-950/90 rounded-[14px] flex items-center justify-center backdrop-blur-md">
              <Palette className="w-7 h-7 text-amber-400" />
            </div>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Quadrex</h1>
          <p className="text-slate-300 text-xs font-medium">
            Plataforma de Troca e Compra de Quadros
          </p>
        </div>

        {/* Main Glass Form Card */}
        <GlassCard variant="panel" className="p-6 sm:p-8 space-y-6 relative border-white/20">
          {/* Tabs Login vs Register */}
          <div className="flex bg-slate-950/60 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setIsRegisterTab(false)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                !isRegisterTab
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Entrar
            </button>
            <button
              onClick={() => setIsRegisterTab(true)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                isRegisterTab
                  ? 'bg-amber-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Criar Conta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegisterTab && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Nome Completo</span>
                  {touched.name && (
                    <span className="text-[10px]">
                      {isNameValid ? (
                        <span className="text-emerald-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Válido</span>
                      ) : (
                        <span className="text-rose-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Mín. 3 caracteres</span>
                      )}
                    </span>
                  )}
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Seu nome ou galeria"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setTouched({ ...touched, name: true });
                    }}
                    className={`glass-input pl-10 pr-4 py-2.5 text-xs rounded-xl w-full text-white ${
                      touched.name ? (isNameValid ? 'glass-input-valid' : 'glass-input-invalid') : ''
                    }`}
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>E-mail / Usuário</span>
                {touched.email && (
                  <span className="text-[10px]">
                    {isEmailValid ? (
                      <span className="text-emerald-400 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Válido</span>
                    ) : (
                      <span className="text-rose-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> E-mail inválido</span>
                    )}
                  </span>
                )}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="seu.email@quadrex.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setTouched({ ...touched, email: true });
                  }}
                  className={`glass-input pl-10 pr-4 py-2.5 text-xs rounded-xl w-full text-white ${
                    touched.email ? (isEmailValid ? 'glass-input-valid' : 'glass-input-invalid') : ''
                  }`}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">Senha</label>
                {!isRegisterTab && (
                  <button
                    type="button"
                    onClick={() => onShowToast('Recuperação de Senha', 'Link de redefinição enviado para o e-mail informado.', 'info')}
                    className="text-[11px] text-amber-300 hover:underline"
                  >
                    Esqueci minha senha
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setTouched({ ...touched, password: true });
                  }}
                  className={`glass-input pl-10 pr-4 py-2.5 text-xs rounded-xl w-full text-white ${
                    touched.password ? (isPasswordValid ? 'glass-input-valid' : 'glass-input-invalid') : ''
                  }`}
                />
              </div>
            </div>

            {isRegisterTab && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Perfil de Acesso Inicial</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRoleSelection('colecionador')}
                    className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition-all ${
                      roleSelection === 'colecionador'
                        ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                        : 'border-white/10 bg-slate-900/40 text-slate-400'
                    }`}
                  >
                    <UserIcon className="w-4 h-4" />
                    Colecionador
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleSelection('admin')}
                    className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition-all ${
                      roleSelection === 'admin'
                        ? 'border-emerald-400 bg-emerald-400/10 text-emerald-300'
                        : 'border-white/10 bg-slate-900/40 text-slate-400'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Administrador
                  </button>
                </div>
              </div>
            )}

            {/* Submit Button with yellow / bottle green gradient */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-600 hover:brightness-110 transition-all shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 mt-2"
            >
              <span>{isRegisterTab ? 'Concluir Cadastro' : 'Entrar na Conta'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center">
            <button
              onClick={() => setIsRegisterTab(!isRegisterTab)}
              className="text-xs text-slate-300 hover:text-amber-300 transition-colors"
            >
              {isRegisterTab ? 'Já possui conta? Clique para entrar' : 'Não tem conta? Criar conta de colecionador'}
            </button>
          </div>
        </GlassCard>

        {/* DEMO QUICK ACCESS CARD - REQUIRED SPECIFICATION */}
        <GlassCard glowColor="amber" className="p-5 space-y-3 border-amber-400/30 bg-amber-400/5">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Acesso Rápido (Demo)</span>
          </div>

          <p className="text-[11px] text-slate-300 leading-relaxed">
            Utilize os atalhos abaixo para preencher automaticamente os dados de teste no formulário acima:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleQuickDemoAdmin}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-900/80 hover:bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Como Administrador</span>
            </button>

            <button
              type="button"
              onClick={handleQuickDemoCollector}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-900/80 hover:bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <UserIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Como Colecionador</span>
            </button>
          </div>

          <div className="text-[10px] text-slate-400 font-mono text-center pt-1 border-t border-white/10">
            Senha padrão para ambos: <span className="text-amber-300 font-bold">123456</span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
