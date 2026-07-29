import React, { useState } from 'react';
import { User, MainView } from '../types';
import {
  Palette,
  ShieldCheck,
  User as UserIcon,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  LayoutDashboard,
  Compass,
  PlusCircle,
  HelpCircle
} from 'lucide-react';

interface NavbarProps {
  currentView: MainView;
  setCurrentView: (view: MainView) => void;
  currentUser: User | null;
  onLogout: () => void;
  onOpenNewListing?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  currentUser,
  onLogout,
  onOpenNewListing
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isLoggedAdmin = currentUser?.role === 'admin';

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between border border-white/15 shadow-2xl backdrop-blur-xl">
        {/* Logo Quadrex */}
        <div
          onClick={() => setCurrentView('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-emerald-500 to-blue-600 p-0.5 shadow-lg shadow-emerald-950/40 group-hover:shadow-amber-400/30 transition-all duration-300">
            <div className="w-full h-full bg-slate-950/80 rounded-[10px] backdrop-blur-md flex items-center justify-center border border-white/20">
              <Palette className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-300 to-blue-400">
                Quadrex
              </span>
              <span className="hidden sm:inline-block text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Arte & Trocas
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium -mt-1 hidden md:block">
              Marketplace de Quadros
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-4 py-2 rounded-xl transition-all ${
              currentView === 'landing'
                ? 'text-amber-300 bg-white/10 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            Início
          </button>
          
          <button
            onClick={() => setCurrentView(currentUser ? 'collector' : 'login')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
              currentView === 'collector'
                ? 'text-emerald-300 bg-white/10 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4 text-emerald-400" />
            Marketplace
          </button>

          {currentUser && onOpenNewListing && (
            <button
              onClick={onOpenNewListing}
              className="px-3.5 py-2 rounded-xl text-amber-300 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 transition-all flex items-center gap-1.5 font-medium text-xs"
            >
              <PlusCircle className="w-4 h-4" />
              Anunciar Quadro
            </button>
          )}
        </nav>

        {/* Right Header Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Admin Panel Button top-right (VISIBLE ONLY WHEN LOGGED USER IS ADMIN) */}
          {isLoggedAdmin && (
            <button
              onClick={() => setCurrentView(currentView === 'admin' ? 'collector' : 'admin')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 border shadow-lg ${
                currentView === 'admin'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-amber-400/20 hover:bg-amber-300'
                  : 'bg-gradient-to-r from-emerald-600 to-blue-600 text-white border-white/20 hover:from-emerald-500 hover:to-blue-500 shadow-emerald-900/30'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              {currentView === 'admin' ? 'Painel do Colecionador' : 'Painel Administrativo'}
            </button>
          )}

          {currentUser ? (
            /* Logged in User Profile Dropdown */
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-left"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-xl object-cover ring-2 ring-emerald-500/50"
                />
                <div className="hidden lg:block text-xs">
                  <p className="font-semibold text-slate-100 leading-tight">{currentUser.name}</p>
                  <p className="text-[10px] text-amber-400 capitalize font-mono">{currentUser.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 glass-panel rounded-2xl p-2 border border-white/20 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  <div className="px-3 py-2 border-b border-white/10 mb-1">
                    <p className="text-xs font-semibold text-white">{currentUser.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentView('collector');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-200 hover:bg-white/10 flex items-center gap-2 transition-colors"
                  >
                    <Compass className="w-4 h-4 text-emerald-400" />
                    Meu Painel / Coleção
                  </button>

                  {isLoggedAdmin && (
                    <button
                      onClick={() => {
                        setCurrentView('admin');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-amber-300 hover:bg-amber-400/10 flex items-center gap-2 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-amber-400" />
                      Painel Administrativo
                    </button>
                  )}

                  <div className="my-1 border-t border-white/10" />

                  <button
                    onClick={() => {
                      onLogout();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/10 flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-rose-400" />
                    Sair da Conta
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Login Button top right when not logged in */
            <button
              onClick={() => setCurrentView('login')}
              className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-400/10"
            >
              <UserIcon className="w-4 h-4" />
              Entrar
            </button>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/10 text-slate-200 hover:text-white border border-white/15"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Glass Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-50 glass-panel rounded-3xl p-6 border border-white/20 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setCurrentView('landing');
                setMobileMenuOpen(false);
              }}
              className="text-left px-4 py-3 rounded-2xl text-sm font-semibold text-slate-100 hover:bg-white/10 flex items-center gap-3"
            >
              <Sparkles className="w-5 h-5 text-amber-400" />
              Início / Apresentação
            </button>

            <button
              onClick={() => {
                setCurrentView(currentUser ? 'collector' : 'login');
                setMobileMenuOpen(false);
              }}
              className="text-left px-4 py-3 rounded-2xl text-sm font-semibold text-slate-100 hover:bg-white/10 flex items-center gap-3"
            >
              <Compass className="w-5 h-5 text-emerald-400" />
              Marketplace de Quadros
            </button>

            {isLoggedAdmin && (
              <button
                onClick={() => {
                  setCurrentView('admin');
                  setMobileMenuOpen(false);
                }}
                className="text-left px-4 py-3 rounded-2xl text-sm font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/30 flex items-center gap-3"
              >
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                Painel Administrativo
              </button>
            )}

            <div className="my-2 border-t border-white/10" />

            {currentUser ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 px-2">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500/50"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">{currentUser.name}</p>
                    <p className="text-xs text-amber-400 capitalize">{currentUser.role}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/20 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair da Conta
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setCurrentView('login');
                  setMobileMenuOpen(false);
                }}
                className="glass-btn-primary w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <UserIcon className="w-5 h-5" />
                Entrar / Criar Conta
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
