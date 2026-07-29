import React, { useState } from 'react';
import { User, Artwork, Transaction, AdminTab, MainView } from '../types';
import { GlassCard } from '../components/GlassCard';
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  ShieldAlert,
  Settings,
  TrendingUp,
  DollarSign,
  Palette,
  CheckCircle2,
  XCircle,
  Lock,
  Unlock,
  Edit2,
  Trash2,
  Plus,
  ShieldCheck,
  Search,
  ArrowRight,
  Filter,
  BarChart3,
  Award,
  Clock,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

interface AdminDashboardProps {
  currentUser: User;
  users: User[];
  artworks: Artwork[];
  transactions: Transaction[];
  onApproveArtwork: (id: string) => void;
  onRejectArtwork: (id: string) => void;
  onToggleUserStatus: (id: string) => void;
  onChangeUserRole: (id: string, role: 'admin' | 'colecionador') => void;
  onAddUser: (user: User) => void;
  setCurrentView: (view: MainView) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  users,
  artworks,
  transactions,
  onApproveArtwork,
  onRejectArtwork,
  onToggleUserStatus,
  onChangeUserRole,
  onAddUser,
  setCurrentView,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [searchTermUsers, setSearchTermUsers] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | 'admin' | 'colecionador'>('all');

  // Modals
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'admin' | 'colecionador'>('colecionador');

  // Platform settings state
  const [commissionFee, setCommissionFee] = useState(5.0);
  const [autoApproveVip, setAutoApproveVip] = useState(false);
  const [enableDirectTrades, setEnableDirectTrades] = useState(true);

  // Mock chart data
  const chartData = [
    { month: 'Jan', vendas: 42000, trocas: 12 },
    { month: 'Fev', vendas: 58000, trocas: 18 },
    { month: 'Mar', vendas: 71000, trocas: 22 },
    { month: 'Abr', vendas: 64000, trocas: 19 },
    { month: 'Mai', vendas: 89000, trocas: 28 },
    { month: 'Jun', vendas: 112000, trocas: 35 },
    { month: 'Jul', vendas: 135000, trocas: 41 }
  ];

  const pendingArtworks = artworks.filter((art) => art.status === 'pending');
  const totalVolume = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTermUsers.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTermUsers.toLowerCase());
    const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter;
    return matchesSearch && matchesRole;
  });

  const handleCreateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250`,
      role: newUserRole,
      status: 'active',
      memberSince: 'Jul 2026',
      totalArtworks: 0,
      totalTrades: 0,
      location: 'São Paulo, SP'
    };

    onAddUser(newUser);
    setIsAddUserModalOpen(false);
    onShowToast('Usuário Cadastrado!', `O usuário ${newUserName} foi adicionado como ${newUserRole}.`, 'success');

    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Banner Header */}
      <GlassCard variant="panel" className="p-6 relative overflow-hidden bg-gradient-to-r from-slate-950 via-emerald-950/40 to-slate-950 border-amber-400/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 text-slate-950 font-bold shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">Painel Administrativo Quadrex</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Modo Gestão
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Controle de usuários, aprovação de quadros, permissões e métricas financeiras da plataforma.
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('collector')}
            className="glass-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
          >
            <CompassIcon />
            <span>Voltar ao Marketplace</span>
          </button>
        </div>
      </GlassCard>

      {/* Main Glass Layout: Sidebar + Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Glass Sidebar Navigation Menu */}
        <aside className="lg:col-span-3 glass-panel p-3 rounded-2xl space-y-2 border-white/15">
          <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Navegação da Plataforma
          </p>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
              activeTab === 'dashboard'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard Métricas</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
              activeTab === 'users'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Users className="w-4 h-4" />
              <span>Gestão de Usuários</span>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] bg-slate-950/40 text-slate-200">
              {users.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('listings')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
              activeTab === 'listings'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <CheckSquare className="w-4 h-4" />
              <span>Moderação de Anúncios</span>
            </div>
            {pendingArtworks.length > 0 && (
              <span className="px-2 py-0.5 rounded-md text-[10px] bg-rose-500 text-white font-bold animate-pulse">
                {pendingArtworks.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('roles')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
              activeTab === 'roles'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-4 h-4" />
              <span>Perfis de Acesso</span>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
              activeTab === 'settings'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Settings className="w-4 h-4" />
              <span>Configurações</span>
            </div>
          </button>
        </aside>

        {/* Content Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* TAB: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Metrics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <GlassCard glowColor="amber" className="p-4 space-y-1">
                  <p className="text-xs text-slate-400 font-medium">Usuários Cadastrados</p>
                  <p className="text-2xl font-black text-amber-400">{users.length}</p>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                    <TrendingUp className="w-3 h-3" /> +14% este mês
                  </p>
                </GlassCard>

                <GlassCard glowColor="emerald" className="p-4 space-y-1">
                  <p className="text-xs text-slate-400 font-medium">Volume de Vendas</p>
                  <p className="text-2xl font-black text-emerald-400 font-mono">
                    R$ {totalVolume.toLocaleString('pt-BR')}
                  </p>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                    <TrendingUp className="w-3 h-3" /> +28% este trimestre
                  </p>
                </GlassCard>

                <GlassCard glowColor="blue" className="p-4 space-y-1">
                  <p className="text-xs text-slate-400 font-medium">Quadros no Catálogo</p>
                  <p className="text-2xl font-black text-blue-400">{artworks.length}</p>
                  <p className="text-[10px] text-slate-300">
                    {pendingArtworks.length} pendentes de aprovação
                  </p>
                </GlassCard>

                <GlassCard className="p-4 space-y-1">
                  <p className="text-xs text-slate-400 font-medium">Comissão da Plataforma ({commissionFee}%)</p>
                  <p className="text-2xl font-black text-purple-400 font-mono">
                    R$ {(totalVolume * (commissionFee / 100)).toLocaleString('pt-BR')}
                  </p>
                  <p className="text-[10px] text-purple-300">Receita estimada da curadoria</p>
                </GlassCard>
              </div>

              {/* Recharts Volume Chart */}
              <GlassCard className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">Evolução Transacional de Quadros</h3>
                    <p className="text-xs text-slate-400">Volume de vendas (R$) e número de trocas efetuadas</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300">
                    2026
                  </span>
                </div>

                <div className="h-64 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorTrocas" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#facc15" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                      <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                      <YAxis stroke="#94a3b8" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '12px',
                          color: '#fff'
                        }}
                      />
                      <Area type="monotone" dataKey="vendas" stroke="#10b981" fillOpacity={1} fill="url(#colorVendas)" name="Vendas (R$)" />
                      <Area type="monotone" dataKey="trocas" stroke="#facc15" fillOpacity={1} fill="url(#colorTrocas)" name="Trocas Realizadas" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              {/* Recent Transactions Table */}
              <GlassCard className="p-6 space-y-4">
                <h3 className="text-base font-bold text-white">Últimas Transações Mediadas</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono text-[10px] border-b border-white/10">
                      <tr>
                        <th className="p-3">Obra</th>
                        <th className="p-3">Comprador / Proponente</th>
                        <th className="p-3">Vendedor</th>
                        <th className="p-3">Tipo</th>
                        <th className="p-3 text-right">Valor R$</th>
                        <th className="p-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-white/5">
                          <td className="p-3 flex items-center gap-2 font-semibold text-white">
                            <img src={tx.artworkImage} alt="" className="w-8 h-8 rounded-lg object-cover" />
                            <span className="truncate max-w-[180px]">{tx.artworkTitle}</span>
                          </td>
                          <td className="p-3">{tx.buyerName}</td>
                          <td className="p-3">{tx.sellerName}</td>
                          <td className="p-3 capitalize">{tx.type === 'purchase' ? 'Venda Direta' : 'Troca de Obras'}</td>
                          <td className="p-3 text-right font-mono font-bold text-amber-400">
                            R$ {tx.amount.toLocaleString('pt-BR')}
                          </td>
                          <td className="p-3 text-center">
                            <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </div>
          )}

          {/* TAB: USUÁRIOS */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-white">Gestão de Usuários da Comunidade</h2>
                <button
                  onClick={() => setIsAddUserModalOpen(true)}
                  className="glass-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Adicionar Novo Usuário
                </button>
              </div>

              {/* Filters */}
              <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row gap-4 border-white/15">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar usuário por nome ou e-mail..."
                    value={searchTermUsers}
                    onChange={(e) => setSearchTermUsers(e.target.value)}
                    className="glass-input pl-10 pr-4 py-2 text-xs rounded-xl text-white w-full"
                  />
                </div>

                <select
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value as any)}
                  className="glass-input px-3 py-2 text-xs rounded-xl text-white bg-slate-950"
                >
                  <option value="all">Todos os Perfis</option>
                  <option value="admin">Apenas Administradores</option>
                  <option value="colecionador">Apenas Colecionadores</option>
                </select>
              </div>

              {/* Users Table */}
              <GlassCard className="p-0 overflow-hidden border-white/15">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900/90 text-slate-400 uppercase font-mono text-[10px] border-b border-white/10">
                      <tr>
                        <th className="p-4">Usuário</th>
                        <th className="p-4">Perfil de Acesso</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Cadastro</th>
                        <th className="p-4 text-center">Ações de Gestão</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-white/5">
                          <td className="p-4 flex items-center gap-3">
                            <img src={u.avatar} alt="" className="w-9 h-9 rounded-xl object-cover ring-1 ring-white/20" />
                            <div>
                              <p className="font-bold text-white">{u.name}</p>
                              <p className="text-[11px] text-slate-400">{u.email}</p>
                            </div>
                          </td>

                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                              u.role === 'admin'
                                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                                : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            }`}>
                              {u.role}
                            </span>
                          </td>

                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                              u.status === 'active'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-rose-500/20 text-rose-300'
                            }`}>
                              {u.status === 'active' ? 'Ativo' : 'Bloqueado'}
                            </span>
                          </td>

                          <td className="p-4 text-slate-400">{u.memberSince}</td>

                          <td className="p-4">
                            <div className="flex items-center justify-center gap-2">
                              {/* Toggle Role Button */}
                              <button
                                onClick={() => {
                                  const newRole = u.role === 'admin' ? 'colecionador' : 'admin';
                                  onChangeUserRole(u.id, newRole);
                                  onShowToast(
                                    'Perfil Alterado!',
                                    `Perfil de ${u.name} alterado para ${newRole}.`,
                                    'info'
                                  );
                                }}
                                className="p-2 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-slate-950 text-amber-300 text-[11px] font-semibold transition-all flex items-center gap-1"
                                title="Alterar perfil entre Admin e Colecionador"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                {u.role === 'admin' ? 'Mudar p/ Colecionador' : 'Promover a Admin'}
                              </button>

                              {/* Toggle Block Status */}
                              <button
                                onClick={() => {
                                  onToggleUserStatus(u.id);
                                  onShowToast(
                                    u.status === 'active' ? 'Usuário Bloqueado' : 'Usuário Desbloqueado',
                                    `Status de ${u.name} atualizado com sucesso.`,
                                    u.status === 'active' ? 'error' : 'success'
                                  );
                                }}
                                className={`p-2 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 ${
                                  u.status === 'active'
                                    ? 'bg-rose-500/20 hover:bg-rose-500 text-rose-300'
                                    : 'bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300'
                                }`}
                              >
                                {u.status === 'active' ? (
                                  <>
                                    <Lock className="w-3.5 h-3.5" /> Bloquear
                                  </>
                                ) : (
                                  <>
                                    <Unlock className="w-3.5 h-3.5" /> Desbloquear
                                  </>
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </div>
          )}

          {/* TAB: CONTROLE DE ANÚNCIOS (MODERAÇÃO) */}
          {activeTab === 'listings' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Controle & Moderação de Anúncios</h2>
                <span className="text-xs text-amber-300 font-semibold bg-amber-400/10 px-3 py-1 rounded-xl border border-amber-400/30">
                  {pendingArtworks.length} anúncios aguardando análise
                </span>
              </div>

              {pendingArtworks.length === 0 ? (
                <GlassCard className="p-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h3 className="text-base font-bold text-white">Nenhum Anúncio Pendente!</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Todos os quadros submetidos pelos colecionadores já foram analisados e aprovados para publicação no marketplace.
                  </p>
                </GlassCard>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pendingArtworks.map((art) => (
                    <GlassCard key={art.id} glowColor="amber" className="p-5 space-y-4">
                      <div className="flex gap-4">
                        <img
                          src={art.imageUrl}
                          alt={art.title}
                          className="w-28 h-28 rounded-xl object-cover ring-1 ring-white/20"
                        />
                        <div className="space-y-1 flex-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded">
                            Pendente de Curadoria
                          </span>
                          <h3 className="text-base font-bold text-white leading-tight">{art.title}</h3>
                          <p className="text-xs text-slate-300">{art.artist} ({art.year})</p>
                          <p className="text-xs text-slate-400">{art.technique} — {art.dimensions}</p>
                          <p className="text-sm font-black font-mono text-emerald-400">
                            R$ {art.price.toLocaleString('pt-BR')}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 bg-white/5 p-3 rounded-xl italic">
                        "{art.description}"
                      </p>

                      <div className="flex items-center gap-3 pt-2">
                        <button
                          onClick={() => {
                            onApproveArtwork(art.id);
                            onShowToast('Anúncio Aprovado!', `O quadro "${art.title}" está publicado no marketplace.`, 'success');
                          }}
                          className="flex-1 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Aprovar para Publicação
                        </button>

                        <button
                          onClick={() => {
                            onRejectArtwork(art.id);
                            onShowToast('Anúncio Recusado', `O anúncio foi recusado.`, 'info');
                          }}
                          className="py-2.5 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 border border-rose-500/30"
                        >
                          <XCircle className="w-4 h-4" />
                          Recusar
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: PERFIS DE ACESSO */}
          {activeTab === 'roles' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Gestão de Perfis & Permissões</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard glowColor="amber" className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Perfil: Administrador</h3>
                      <p className="text-xs text-slate-400">Acesso irrestrito a toda a plataforma Quadrex</p>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Curadoria e aprovação de anúncios de quadros
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Bloqueio e gestão de contas de usuários
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Alteração de perfis de acesso
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Gestão financeira e comissões da plataforma
                    </li>
                  </ul>
                </GlassCard>

                <GlassCard glowColor="blue" className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Perfil: Colecionador</h3>
                      <p className="text-xs text-slate-400">Membro da comunidade de arte</p>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-300 border-t border-white/10 pt-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Explorar e comprar quadros do marketplace
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Propor trocas de quadros com volta em dinheiro
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Cadastrar quadros para venda ou troca
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Gerenciar galeria pessoal e certificados
                    </li>
                  </ul>
                </GlassCard>
              </div>
            </div>
          )}

          {/* TAB: CONFIGURAÇÕES */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Configurações Gerais da Plataforma</h2>

              <GlassCard className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white uppercase tracking-wider">
                    Taxa de Comissão por Intermediação de Venda (%)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      step="0.5"
                      value={commissionFee}
                      onChange={(e) => setCommissionFee(Number(e.target.value))}
                      className="glass-input p-3 text-sm rounded-xl font-mono text-amber-300 font-bold w-32"
                    />
                    <span className="text-xs text-slate-400">
                      Cobrado do vendedor na conclusão de cada intermediação com certificado.
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Aprovação Automática de Colecionadores VIP</h4>
                      <p className="text-xs text-slate-400">Permitir anúncios sem necessidade de moderação manual prévia</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={autoApproveVip}
                      onChange={(e) => setAutoApproveVip(e.target.checked)}
                      className="w-5 h-5 rounded accent-amber-400"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">Habilitar Trocas Diretas com Diferença em Dinheiro</h4>
                      <p className="text-xs text-slate-400">Permitir ajuste financeiro em propostas de troca de obras</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={enableDirectTrades}
                      onChange={(e) => setEnableDirectTrades(e.target.checked)}
                      className="w-5 h-5 rounded accent-emerald-400"
                    />
                  </div>
                </div>

                <button
                  onClick={() => onShowToast('Configurações Salvas!', 'Os parâmetros do Quadrex foram atualizados.', 'success')}
                  className="glass-btn-primary px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider"
                >
                  Salvar Parâmetros
                </button>
              </GlassCard>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: ADICIONAR USUÁRIO */}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <GlassCard variant="panel" className="max-w-md w-full space-y-6 relative border-amber-400/30">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                Cadastrar Novo Usuário
              </h3>
              <button
                onClick={() => setIsAddUserModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateUserSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Nome Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Nome do usuário"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">E-mail</label>
                <input
                  type="email"
                  required
                  placeholder="email@quadrex.com"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Perfil de Acesso</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as any)}
                  className="glass-input p-2.5 text-xs rounded-xl w-full text-white bg-slate-950"
                >
                  <option value="colecionador">Colecionador</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>

              <button
                type="submit"
                className="glass-btn-primary w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Confirmar Cadastro
              </button>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

const CompassIcon = () => (
  <svg className="w-4 h-4 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);
