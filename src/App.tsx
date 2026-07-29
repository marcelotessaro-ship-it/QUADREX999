import React, { useState } from 'react';
import { User, Artwork, TradeProposal, Transaction, MainView } from './types';
import { INITIAL_USERS, INITIAL_ARTWORKS, INITIAL_TRADE_PROPOSALS, INITIAL_TRANSACTIONS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NotificationToast, ToastMessage } from './components/NotificationToast';
import { LandingPage } from './views/LandingPage';
import { LoginPage } from './views/LoginPage';
import { CollectorDashboard } from './views/CollectorDashboard';
import { AdminDashboard } from './views/AdminDashboard';
import { GlassCard } from './components/GlassCard';
import { ShoppingBag, ArrowRightLeft, ShieldCheck, Award, X } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<MainView>('landing');
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [artworks, setArtworks] = useState<Artwork[]>(INITIAL_ARTWORKS);
  const [tradeProposals, setTradeProposals] = useState<TradeProposal[]>(INITIAL_TRADE_PROPOSALS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Toast Notifications State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Selected Artwork Modal State
  const [inspectArtwork, setInspectArtwork] = useState<Artwork | null>(null);

  const showToast = (title: string, description?: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleLoginSuccess = (email: string, role: 'admin' | 'colecionador') => {
    let matchedUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!matchedUser) {
      // Create user on the fly if new email
      matchedUser = {
        id: `usr_${Date.now()}`,
        name: email.split('@')[0].toUpperCase(),
        email: email,
        avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250`,
        role: role,
        status: 'active',
        memberSince: 'Jul 2026',
        totalArtworks: 0,
        totalTrades: 0,
        location: 'São Paulo, SP'
      };
      setUsers((prev) => [...prev, matchedUser!]);
    }

    setCurrentUser(matchedUser);

    if (matchedUser.role === 'admin') {
      setCurrentView('collector'); // Navigate to collector panel first, where top-right admin button is active
    } else {
      setCurrentView('collector');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
    showToast('Sessão Encerrada', 'Você saiu da sua conta.', 'info');
  };

  // Artwork & Listing Actions
  const handleAddArtwork = (newArt: Artwork) => {
    setArtworks((prev) => [newArt, ...prev]);
  };

  const handleApproveArtwork = (id: string) => {
    setArtworks((prev) =>
      prev.map((art) => (art.id === id ? { ...art, status: 'approved' } : art))
    );
  };

  const handleRejectArtwork = (id: string) => {
    setArtworks((prev) =>
      prev.map((art) => (art.id === id ? { ...art, status: 'rejected' } : art))
    );
  };

  // Trade & Purchase Actions
  const handleCreateTradeProposal = (newProposal: TradeProposal) => {
    setTradeProposals((prev) => [newProposal, ...prev]);
  };

  const handleAcceptTradeProposal = (proposalId: string) => {
    const prop = tradeProposals.find((p) => p.id === proposalId);
    if (!prop) return;

    setTradeProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, status: 'accepted' } : p))
    );

    // Swap owners of offered and target artwork
    setArtworks((prev) =>
      prev.map((art) => {
        if (art.id === prop.artworkOfferedId) {
          return {
            ...art,
            ownerId: prop.receiverId,
            ownerName: prop.receiverName,
            status: 'traded'
          };
        }
        if (art.id === prop.artworkTargetId) {
          return {
            ...art,
            ownerId: prop.proposerId,
            ownerName: prop.proposerName,
            status: 'traded'
          };
        }
        return art;
      })
    );

    // Record Transaction
    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      type: 'trade',
      artworkTitle: `${prop.artworkOfferedTitle} ↔ ${prop.artworkTargetTitle}`,
      artworkImage: prop.artworkOfferedImage,
      buyerName: prop.proposerName,
      sellerName: prop.receiverName,
      amount: Math.abs(prop.cashDifference),
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleRejectTradeProposal = (proposalId: string) => {
    setTradeProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, status: 'rejected' } : p))
    );
  };

  const handleBuyArtwork = (artworkId: string) => {
    if (!currentUser) return;
    const targetArt = artworks.find((a) => a.id === artworkId);
    if (!targetArt) return;

    // Change ownership to current user
    setArtworks((prev) =>
      prev.map((art) =>
        art.id === artworkId
          ? {
              ...art,
              ownerId: currentUser.id,
              ownerName: currentUser.name,
              ownerAvatar: currentUser.avatar,
              status: 'approved'
            }
          : art
      )
    );

    // Record Transaction
    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      type: 'purchase',
      artworkTitle: targetArt.title,
      artworkImage: targetArt.imageUrl,
      buyerName: currentUser.name,
      sellerName: targetArt.ownerName,
      amount: targetArt.price,
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  // User Management Actions
  const handleToggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' }
          : u
      )
    );
  };

  const handleChangeUserRole = (userId: string, role: 'admin' | 'colecionador') => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role } : u))
    );
    if (currentUser?.id === userId) {
      setCurrentUser((prev) => (prev ? { ...prev, role } : null));
    }
  };

  const handleAddUser = (newUser: User) => {
    setUsers((prev) => [...prev, newUser]);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950">
      {/* Header Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenNewListing={() => {
          if (currentUser) {
            setCurrentView('collector');
          } else {
            setCurrentView('login');
          }
        }}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage
            artworks={artworks}
            setCurrentView={setCurrentView}
            onSelectArtwork={(art) => setInspectArtwork(art)}
          />
        )}

        {currentView === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            users={users}
            onShowToast={showToast}
          />
        )}

        {currentView === 'collector' && currentUser && (
          <CollectorDashboard
            currentUser={currentUser}
            artworks={artworks}
            tradeProposals={tradeProposals}
            onAddArtwork={handleAddArtwork}
            onCreateTradeProposal={handleCreateTradeProposal}
            onAcceptTradeProposal={handleAcceptTradeProposal}
            onRejectTradeProposal={handleRejectTradeProposal}
            onBuyArtwork={handleBuyArtwork}
            setCurrentView={setCurrentView}
            onShowToast={showToast}
          />
        )}

        {currentView === 'admin' && currentUser && currentUser.role === 'admin' && (
          <AdminDashboard
            currentUser={currentUser}
            users={users}
            artworks={artworks}
            transactions={transactions}
            onApproveArtwork={handleApproveArtwork}
            onRejectArtwork={handleRejectArtwork}
            onToggleUserStatus={handleToggleUserStatus}
            onChangeUserRole={handleChangeUserRole}
            onAddUser={handleAddUser}
            setCurrentView={setCurrentView}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Feedback */}
      <NotificationToast toasts={toasts} onDismiss={dismissToast} />

      {/* Artwork Inspection Modal */}
      {inspectArtwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <GlassCard variant="panel" className="max-w-2xl w-full p-6 sm:p-8 space-y-6 relative border-amber-400/30">
            <button
              onClick={() => setInspectArtwork(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-xl bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img src={inspectArtwork.imageUrl} alt="" className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-lg text-[10px] font-bold text-amber-300 backdrop-blur-md">
                  {inspectArtwork.certificateId}
                </div>
              </div>

              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {inspectArtwork.style}
                  </span>
                  <h2 className="text-xl font-black text-white mt-2">{inspectArtwork.title}</h2>
                  <p className="text-xs text-slate-300 font-medium">{inspectArtwork.artist} ({inspectArtwork.year})</p>
                  <p className="text-xs text-slate-400 italic mt-0.5">{inspectArtwork.technique}</p>

                  <div className="my-4 p-3 rounded-xl bg-slate-950/60 border border-white/10 space-y-1">
                    <p className="text-[11px] text-slate-400 font-medium">Dimensões: {inspectArtwork.dimensions}</p>
                    <p className="text-xs text-slate-200">{inspectArtwork.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <img src={inspectArtwork.ownerAvatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                    <span className="text-xs text-slate-300">Proprietário: <strong className="text-white">{inspectArtwork.ownerName}</strong></span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Valor Estimado</span>
                    <span className="text-xl font-black text-amber-400 font-mono">
                      R$ {inspectArtwork.price.toLocaleString('pt-BR')}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setInspectArtwork(null);
                      if (currentUser) {
                        setCurrentView('collector');
                      } else {
                        setCurrentView('login');
                        showToast('Faça Login para Negociar', 'Entre com sua conta de colecionador para comprar ou propor trocas.', 'info');
                      }
                    }}
                    className="glass-btn-primary w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Negociar este Quadro</span>
                  </button>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
